# Bot Integration

```javascript
// Bot sends Mini App
bot.command('app', ctx => {
  ctx.reply('Open the app:', {
    reply_markup: {
      inline_keyboard: [[{ text: '🚀 Open App', web_app: { url: 'https://your-app.com' } }]],
    },
  });
});
```

```

```
