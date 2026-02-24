const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Select a member and kick them (but not really).')
        .addUserOption(option => option.setName('target').setDescription('The member to kick').setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
    async execute(interaction) {
        const member = interaction.options.getMember('target');
        if (!member) return interaction.reply({ content: 'Member not found.', ephemeral: true });

        if (!member.kickable) {
            return interaction.reply({ content: 'I cannot kick this user!', ephemeral: true });
        }

        await member.kick();
        await interaction.reply(`${member.user.username} was kicked.`);
    },
};
