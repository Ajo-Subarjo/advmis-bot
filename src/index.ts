import { App } from "@slack/bolt" ;
import { config } from "dotenv" ;
import { channel } from "node:diagnostics_channel";
import { eventLoopUtilization } from "node:perf_hooks";
import { text } from "node:stream/consumers";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNIN_SECRET!,
});




(async() => {
    
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> wellcome to my channel`)
        }
    })

    app.event('member_left_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> has left the channel`)
        }
    })

    app.message(/hallo/i, async ({ message, say }) =>{
        if (message.subtype !== undefined) return;
        
        await say(`hallo <@${message.user}>, nice to meet you`)
    })

    app.message("ping", async ({ message, say }) => {
        if (message.subtype !== undefined) return;

        await say({ text: "pong", thread_ts: message.ts })
    })


    app.command("/advent" , async ({ command, ack, respond, client}) => {
        await ack()
        const now = new Date();

        if (now.getDate() <= 24) {
            await respond({
                response_type: "in_channel",
                text: `Day ${now.getDate()} of 24 `
            })
        }
    })


    await app.start(process.env.PORT || 3000);
    app.logger.info('Advis-Bot is running');

})();





