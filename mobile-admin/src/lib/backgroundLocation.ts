import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';
import haversine from 'haversine';

export const LOCATION_TRACKING_TASK = 'BACKGROUND_LOCATION_TASK';

TaskManager.defineTask(LOCATION_TRACKING_TASK, async ({ data, error }) => {
  if (error) {
    console.error('Background location task error:', error);
    return;
  }
  
  if (data) {
    const { locations } = data as { locations: Location.LocationObject[] };
    if (!locations || locations.length === 0) return;
    
    const location = locations[0];
    const { latitude, longitude } = location.coords;

    try {
      // 1. Lấy thông tin chuyến đi đang kích hoạt từ AsyncStorage
      const activeTripStr = await AsyncStorage.getItem('@active_trip');
      if (!activeTripStr) {
        // Không có chuyến đi -> Tắt background task để tiết kiệm pin
        await Location.stopLocationUpdatesAsync(LOCATION_TRACKING_TASK);
        return;
      }
      
      const activeTrip = JSON.parse(activeTripStr);
      const tripId = activeTrip.id;

      // 2. Lưu toạ độ mới vào bảng driver_locations
      await supabase.from('driver_locations').insert({
        trip_id: tripId,
        latitude,
        longitude,
        recorded_at: new Date().toISOString()
      });

      // 3. Tính toán cộng dồn quãng đường
      const lastLocationStr = await AsyncStorage.getItem('@last_location');
      let incrementalKm = 0;
      
      if (lastLocationStr) {
        const lastLocation = JSON.parse(lastLocationStr);
        incrementalKm = haversine(
          { latitude: lastLocation.latitude, longitude: lastLocation.longitude },
          { latitude, longitude },
          { unit: 'meter' }
        ) / 1000; // Đổi sang km
      }

      if (incrementalKm > 0.05) { // Chỉ cập nhật nếu di chuyển > 50m
        const currentKmStr = await AsyncStorage.getItem('@total_km');
        const currentKm = currentKmStr ? parseFloat(currentKmStr) : 0;
        const newTotalKm = currentKm + incrementalKm;
        
        await AsyncStorage.setItem('@total_km', newTotalKm.toString());
        await AsyncStorage.setItem('@last_location', JSON.stringify({ latitude, longitude }));
        
        // Cập nhật lên server thỉnh thoảng (tránh spam update)
        await supabase.from('trips').update({ total_km: newTotalKm }).eq('id', tripId);
      } else if (!lastLocationStr) {
        // Lần đầu ghi nhận
        await AsyncStorage.setItem('@last_location', JSON.stringify({ latitude, longitude }));
      }

    } catch (err) {
      console.error('Lỗi khi xử lý toạ độ ngầm:', err);
    }
  }
});
