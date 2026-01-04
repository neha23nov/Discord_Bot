const dotenv=require("dotenv");
dotenv.config();
const {REST}=require("discord.js");
const {Routes}=require("discord-api-types/v10");

// const commands=[{
//     name:"ping",
//     description:"Replies with Pong!"
// }]

const commands=[{
    "name":"create",
    description:"Creates a new short Url"
}]
const rest=new REST({version:"10"}).setToken(process.env.token);

(async()=>{
try {
  console.log('Started refreshing application (/) commands.');

  await rest.put(Routes.applicationCommands(process.env.Client_ID), { body: commands });

  console.log('Successfully reloaded application (/) commands.');
} catch (error) {
  console.error(error);
}
})();