const { SlashCommandBuilder } = require('discord.js');
const { useMainPlayer } = require('discord-player');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Plays a song in your voice channel.')
        .addStringOption(option =>
            option.setName('query')
                .setDescription('The song to play (URL or search term)')
                .setRequired(true)
        ),
    async execute(interaction) {
        const player = useMainPlayer(); // Get the player instance handling all the music stuff

        if (!interaction.member.voice.channel) {
            return interaction.reply({ content: 'You need to be in a voice channel to use this command!', ephemeral: true });
        }

        const query = interaction.options.getString('query');

        await interaction.deferReply();

        try {
            const { track } = await player.play(interaction.member.voice.channel, query, {
                nodeOptions: {
                    metadata: interaction // Store the interaction to access it later (e.g. in event listeners)
                }
            });

            return interaction.editReply(`🎶 | **${track.title}** added to queue!`);
        } catch (error) {
            console.error(error);
            return interaction.editReply({ content: `Something went wrong! Error: ${error.message}` });
        }
    },
};
