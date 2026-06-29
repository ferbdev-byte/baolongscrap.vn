const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Giới hạn số luồng để tránh lỗi EMFILE trên Windows
config.maxWorkers = 2;

// Tắt hoàn toàn bộ nhớ đệm (Cache) của Metro để ngăn chặn lỗi EMFILE triệt để
config.cacheStores = [];

module.exports = withNativeWind(config, { input: './global.css' });
