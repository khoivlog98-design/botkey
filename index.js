Const { 
    Client, 
    GatewayIntentBits, 
    EmbedBuilder, 
    ActionRowBuilder, 
    StringSelectMenuBuilder, 
    StringSelectMenuOptionBuilder 
} = require('discord.js');

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent 
    ] 
});

// ==========================================
// 📦 KHO CHỨA KEY CỦA 2 SẢN PHẨM
// Thêm key của bạn vào giữa các dấu ngoặc vuông [], phân cách bằng dấu phẩy
// ==========================================
const khoKey = {
    'aorura': [
        'AORURA-KEY-001',
        'AORURA-KEY-002',
        'AORURA-KEY-003'
    ],
    'brmod': [
        'BRMOD-KEY-111',
        'BRMOD-KEY-222'
    ]
};

client.on('ready', () => {
    console.log(`🤖 Bot ${client.user.tag} đã sẵn sàng hoạt động!`);
});

// 1. LỆNH TẠO BẢNG MUA HÀNG (!start hoặc !shop)
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content === '!start' || message.content === '!shop') {
        const shopEmbed = new EmbedBuilder()
            .setColor(0x00AE86) // Màu xanh ngọc lục bảo
            .setTitle('🔥 HỆ THỐNG LẤY KEY TỰ ĐỘNG')
            .setDescription(
                `Chào mừng **${message.author.username}** đến với hệ thống nhận Key!\n\n` +
                `✨ **DANH SÁCH SẢN PHẨM:**\n` +
                `🔹 **AORURA:** Còn lại **${khoKey['aorura'].length}** key\n` +
                `🔴 **BR MOD:** Còn lại **${khoKey['brmod'].length}** key\n\n` +
                `👉 *Vui lòng chọn sản phẩm ở Menu thả xuống bên dưới để nhận Key qua DM!*`
            )
            .setFooter({ text: 'Hệ thống phát key tự động 24/7' });

        // Menu chọn 2 sản phẩm
        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId('select_lay_key')
            .setPlaceholder('🛒 | Chọn AORURA hoặc BR MOD để lấy key')
            .addOptions(
                new StringSelectMenuOptionBuilder()
                    .setLabel('AORURA')
                    .setDescription(`Nhận key AORURA (Còn lại: ${khoKey['aorura'].length})`)
                    .setValue('aorura')
                    .setEmoji('🔹'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('BR MOD')
                    .setDescription(`Nhận key BR MOD (Còn lại: ${khoKey['brmod'].length})`)
                    .setValue('brmod')
                    .setEmoji('🔴')
            );

        const rowSelect = new ActionRowBuilder().addComponents(selectMenu);

        await message.channel.send({
            embeds: [shopEmbed],
            components: [rowSelect]
        });
    }
});

// 2. XỬ LÝ KHI KHÁCH CHỌN AORURA HOẶC BR MOD
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isStringSelectMenu()) return;

    if (interaction.customId === 'select_lay_key') {
        const sanPhamDaChon = interaction.values[0]; // 'aorura' hoặc 'brmod'
        const tenSanPham = sanPhamDaChon === 'aorura' ? 'AORURA' : 'BR MOD';
        const danhSachKey = khoKey[sanPhamDaChon];

        // Hoãn phản hồi để tránh lỗi timeout
        await interaction.deferReply({ ephemeral: true });

        // Kiểm tra xem kho còn key không
        if (!danhSachKey || danhSachKey.length === 0) {
            return interaction.editReply({
                content: `❌ **Sản phẩm ${tenSanPham} hiện tại đã HẾT KEY!** Vui lòng liên hệ Admin để thêm key.`
            });
        }

        // Rút 1 Key ra khỏi kho
        const keyDaLay = danhSachKey.shift();

        try {
            // Gửi key vào DM riêng cho khách
            await interaction.user.send(
                `🎉 **BẠN ĐÃ NHẬN KEY THÀNH CÔNG!**\n\n` +
                `📦 **Sản phẩm:** \`${tenSanPham}\`\n` +
                `🔑 **Key của bạn:** \`${keyDaLay}\`\n\n` +
                `⚠️ *Cảm ơn bạn đã sử dụng dịch vụ!*`
            );

            // Thông báo xác nhận cho khách (chỉ người bấm nhìn thấy)
            await interaction.editReply({
                content: `✅ Đã lấy key thành công! Bot đã gửi **Key ${tenSanPham}** vào **Tin nhắn riêng (DM)** của bạn.`
            });

        } catch (error) {
            // Nếu khách chặn DM -> Trả key lại vào kho
            danhSachKey.unshift(keyDaLay);

            await interaction.editReply({
                content: `⚠️ **Lỗi:** Bot không thể gửi tin nhắn riêng cho bạn!\n👉 Vui lòng mở tính năng **Cho phép tin nhắn riêng từ thành viên Server (Allow DMs)** trong cài đặt Discord rồi thử lại.`
            });
        }
    }
});

client.login('MTUzNzQ3MjUxMDQ3ODc4MjUyNA.GU8rOm.Ufo_pVYkm_dkjIV9bOX9vL5nv0DCgKsATh3UeU');
