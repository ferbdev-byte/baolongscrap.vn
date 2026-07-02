import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, Dimensions } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/providers/AuthProvider';
import { Camera as CameraIcon, X, CheckCircle2, MapPin } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LOCATION_TRACKING_TASK } from '@/src/lib/backgroundLocation';

export default function CameraAttendanceScreen() {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [locationPermission, requestLocationPermission] = Location.useForegroundPermissions();
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('Đang chuẩn bị...');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  
  const cameraRef = useRef<any>(null);
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: 'checkin' | 'checkout' | 'waypoint' }>();
  const insets = useSafeAreaInsets();
  const { user, userRole } = useAuth();

  useEffect(() => {
    (async () => {
      if (!cameraPermission?.granted) await requestCameraPermission();
      if (!locationPermission?.granted) await requestLocationPermission();
    })();
  }, []);

  if (!cameraPermission || !locationPermission) {
    return <View className="flex-1 bg-black" />;
  }

  if (!cameraPermission.granted || !locationPermission.granted) {
    return (
      <View className="flex-1 bg-black items-center justify-center p-6">
        <Text className="text-white text-center text-lg mb-6">
          App cần quyền sử dụng Camera và Vị trí để báo cáo công trình.
        </Text>
        <TouchableOpacity 
          className="bg-emerald-500 py-4 px-8 rounded-full"
          onPress={async () => {
            await requestCameraPermission();
            await requestLocationPermission();
          }}
        >
          <Text className="text-white font-bold text-lg">Cấp quyền</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    
    try {
      setLoading(true);
      setStatusText('Đang chụp ảnh...');
      
      const photo = await cameraRef.current.takePictureAsync({ 
        quality: 0.3, // Nén ảnh để upload nhanh
        base64: true 
      });
      setPhotoUri(photo.uri);

      setStatusText('Đang lấy vị trí GPS...');
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced
      });

      setStatusText('Đang lưu dữ liệu lên máy chủ...');
      
      // Upload photo
      const userId = user?.id;
      if (!userId) throw new Error('Không tìm thấy thông tin người dùng');

      const fileName = `${userId}_${new Date().getTime()}.jpg`;
      
      // Convert base64 to ArrayBuffer
      const { decode } = require('base64-arraybuffer');
      const arrayBuffer = decode(photo.base64);

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('attendance_proofs')
        .upload(fileName, arrayBuffer, {
          contentType: 'image/jpeg'
        });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('attendance_proofs')
        .getPublicUrl(fileName);

      if (type === 'waypoint') {
        // Lưu vào location_waypoints
        const { error: dbError } = await supabase
          .from('location_waypoints')
          .insert({
            user_id: userId,
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            photo_url: publicUrlData.publicUrl,
            location_note: 'Báo cáo lộ trình / Tới công trình'
          });
        if (dbError) throw dbError;
      } else {
        // Lấy log hôm nay
        const todayStr = new Date().toISOString().split('T')[0];
        const { data: todayLog } = await supabase
          .from('attendance_logs')
          .select('*')
          .eq('user_id', userId)
          .gte('created_at', `${todayStr}T00:00:00Z`)
          .lte('created_at', `${todayStr}T23:59:59Z`)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (type === 'checkout' && todayLog) {
          // Tính OT (nếu cần) và update check_out_time, check_out_photo_url
          const now = new Date();
          const checkoutISO = now.toISOString();
          let otHours = 0;
          
          // Giả định chuẩn 17:30
          const stdCheckoutDate = new Date(now);
          stdCheckoutDate.setHours(17, 30, 0, 0);
          
          const checkInDate = new Date(todayLog.check_in_time || todayLog.created_at);
          const otStartTime = checkInDate > stdCheckoutDate ? checkInDate : stdCheckoutDate;
          
          if (now > otStartTime) {
             const diffMs = now.getTime() - otStartTime.getTime();
             otHours = parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));
          }

          const { error: dbError } = await supabase
            .from('attendance_logs')
            .update({
              check_out_time: checkoutISO,
              check_out_photo_url: publicUrlData.publicUrl,
              overtime_hours: otHours
            })
            .eq('id', todayLog.id);
          if (dbError) throw dbError;

          // Kết thúc chuyến đi
          const activeTripStr = await AsyncStorage.getItem('@active_trip');
          if (activeTripStr) {
            const activeTrip = JSON.parse(activeTripStr);
            await supabase
              .from('trips')
              .update({ status: 'completed' })
              .eq('id', activeTrip.id);
            
            await AsyncStorage.removeItem('@active_trip');
            await AsyncStorage.removeItem('@last_location');
            await AsyncStorage.removeItem('@total_km');
            
            // Dừng background tracking
            const hasStarted = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK);
            if (hasStarted) {
              await Location.stopLocationUpdatesAsync(LOCATION_TRACKING_TASK);
            }
          }
        } else {
          // Check-in (Insert new log)
          const { error: dbError } = await supabase
            .from('attendance_logs')
            .insert({
              user_id: userId,
              attendance_type: 'remote',
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              photo_url: publicUrlData.publicUrl,
              status: 'present',
              location_note: 'Chấm công công trình (Check-in)'
            });
          if (dbError) throw dbError;

          // Bắt đầu chuyến đi mới (Chỉ dành cho Tài xế)
          if (userRole === 'driver') {
            const { data: tripData, error: tripError } = await supabase
              .from('trips')
              .insert({
                driver_id: userId,
                status: 'in_progress',
                start_location_id: null,
                end_location_id: null,
                vehicle_id: null
              })
              .select()
              .single();
            
            if (!tripError && tripData) {
              await AsyncStorage.setItem('@active_trip', JSON.stringify(tripData));
              
              // Yêu cầu quyền Background Location
              const { status } = await Location.requestBackgroundPermissionsAsync();
              if (status === 'granted') {
                await Location.startLocationUpdatesAsync(LOCATION_TRACKING_TASK, {
                  accuracy: Location.Accuracy.Balanced,
                  timeInterval: 10000,
                  distanceInterval: 50, // Cập nhật mỗi 50 mét
                  showsBackgroundLocationIndicator: true,
                  foregroundService: {
                    notificationTitle: "Đang theo dõi vị trí",
                    notificationBody: "Ứng dụng đang gửi vị trí của bạn về máy chủ."
                  }
                });
              }
            }
          }
        }
      }

      setStatusText('Hoàn tất!');
      Alert.alert('Thành công', type === 'waypoint' ? 'Đã báo cáo lộ trình thành công!' : 'Đã chấm công công trình thành công!', [
        { text: 'OK', onPress: () => router.back() }
      ]);

    } catch (error: any) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể chấm công: ' + error.message);
      setPhotoUri(null);
    } finally {
      // setLoading(false) sẽ được xử lý khi thoát ra, hoặc nếu lỗi
      if (!photoUri) setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-black">
      {photoUri ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#10b981" />
          <Text className="text-white font-bold mt-4 text-lg">{statusText}</Text>
        </View>
      ) : (
        <CameraView 
          style={StyleSheet.absoluteFill} 
          facing="back"
          ref={cameraRef}
        >
          <View className="flex-1 justify-between" style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 40 }}>
            <View className="flex-row justify-between px-4 pt-2">
              <TouchableOpacity 
                className="w-12 h-12 bg-black/40 rounded-full items-center justify-center"
                onPress={() => router.back()}
              >
                <X color="white" size={24} />
              </TouchableOpacity>
              <View className="bg-black/40 px-4 py-2 rounded-full flex-row items-center">
                <MapPin color="#10b981" size={16} />
                <Text className="text-white font-bold ml-2">GPS Đang bật</Text>
              </View>
            </View>

            <View className="items-center pb-8">
              <TouchableOpacity 
                className="w-24 h-24 bg-white/30 rounded-full items-center justify-center border-4 border-white"
                onPress={handleCapture}
                disabled={loading}
              >
                <View className="w-20 h-20 bg-white rounded-full items-center justify-center shadow-lg">
                  <CameraIcon color="#10b981" size={36} />
                </View>
              </TouchableOpacity>
              <Text className="text-white font-bold mt-6 text-lg bg-black/50 px-6 py-2 rounded-full overflow-hidden">
                CHẠM ĐỂ CHẤM CÔNG
              </Text>
            </View>
          </View>
        </CameraView>
      )}
    </View>
  );
}
