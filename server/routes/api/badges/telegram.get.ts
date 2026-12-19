export default defineEventHandler(async event => {
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    throw new Error("The Telegram bot token is missing");
  }

  setHeader(event, "content-type", "application/json");

  const headers = new Headers({ "User-Agent": "FreesmTeam-Website-Pre-Render" });

  const [chat, channel] = await Promise.all([
    fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/getChatMembersCount?chat_id=@freesmsupport`,
      { headers },
    ),
    fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/getChatMembersCount?chat_id=@freesmteam`,
      { headers },
    ),
  ]);

  if (!chat.ok || !channel.ok) {
    throw new Error(
      "Failed to fetch Telegram members count." + " " +
      `Statuses: ${chat.status} (@freesmsupport) / ${channel.status} (@freesmteam)`,
    );
  }

  const [{ "result": support }, { "result": news }] = await Promise.all([
    chat.json(),
    channel.json(),
  ]);

  return { support, news };
});
