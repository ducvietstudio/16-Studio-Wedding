
import { Option, AspectRatioOption } from './types';

// --- CẤU HÌNH LIÊN KẾT GOOGLE SHEET ---
export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx.../exec"; 

export const SUBJECT_COUNT_OPTIONS: Option[] = [
  { 
    value: '1', 
    label: 'Đơn (Cô dâu/Chú rể)', 
    promptDescription: 'a single person (bride or groom), focusing on elegance and emotion' 
  },
  { 
    value: 'bride_solo', 
    label: 'Cô Dâu Đơn (Chân Dung)', 
    promptDescription: 'a stunning solo portrait of the bride, focusing on her beauty, makeup, and dress details' 
  },
  { 
    value: 'groom_solo', 
    label: 'Chú Rể Đơn (Lịch Lãm)', 
    promptDescription: 'a dashing solo portrait of the groom, looking confident, masculine and elegant' 
  },
  { 
    value: '2', 
    label: 'Cặp Đôi (Pre-Wedding)', 
    promptDescription: 'a romantic couple (bride and groom) standing together, intimate and loving interaction, wedding photography style' 
  },
  { 
    value: 'couple_pets', 
    label: 'Cặp Đôi + Thú Cưng', 
    promptDescription: 'the bride and groom posing happily with their beloved pets (dogs or cats), cute and family atmosphere' 
  },
  { 
    value: '3', 
    label: 'Nhóm 3 Người', 
    promptDescription: 'a group of three people in wedding attire, posing naturally' 
  },
  { 
    value: 'family_4', 
    label: 'Gia Đình 4 Người', 
    promptDescription: 'a happy family of 4 (parents and 2 children) in formal wedding/party attire, smiling warmly' 
  },
  { 
    value: 'family_5_plus', 
    label: 'Đại Gia Đình (5+)', 
    promptDescription: 'a large extended family group photo, arranged symmetrically and formally, capturing togetherness' 
  },
  { 
    value: 'friends_group', 
    label: 'Nhóm Bạn Thân (Lầy Lội)', 
    promptDescription: 'a group of close friends or bridesmaids/groomsmen having fun, laughing, dynamic and candid poses' 
  },
  { 
    value: 'more', 
    label: 'Nhóm Bê Tráp/Phụ Dâu', 
    promptDescription: 'a wedding party group, ensuring everyone looks coordinated and happy' 
  },
];

export const COMPOSITION_OPTIONS: Option[] = [
  { 
    value: 'waist_up', 
    label: 'Nửa người (Tiêu chuẩn)', 
    promptDescription: 'a classic romantic mid-shot from the waist up, focusing on the outfits and emotions, soft bokeh background' 
  },
  { 
    value: 'headshot', 
    label: 'Cận mặt (Make-up)', 
    promptDescription: 'a close-up beauty shot focusing on the face, makeup details, and emotional expression, very shallow depth of field' 
  },
  { 
    value: 'full_body', 
    label: 'Toàn thân (Full Look)', 
    promptDescription: 'a full-body shot showcasing the entire wedding dress/suit and the interaction with the scenery' 
  },
  { 
    value: 'wide', 
    label: 'Góc rộng (Cinematic)', 
    promptDescription: 'a wide-angle cinematic shot where the couple is smaller in the frame, emphasizing the majestic landscape or architecture' 
  },
  { 
    value: 'overhead_shot', 
    label: 'Góc Từ Trên Cao (Flycam)', 
    promptDescription: 'a high-angle or drone shot looking down at the couple, showcasing the landscape or dress train spread out' 
  },
  { 
    value: 'back_view', 
    label: 'Từ Phía Sau (Cảm Xúc)', 
    promptDescription: 'shot from behind the couple as they look towards the horizon or scenery, evoking a sense of future and journey together' 
  },
  { 
    value: 'reflection', 
    label: 'Góc Phản Chiếu', 
    promptDescription: 'an artistic shot capturing the couple reflection in water, a mirror, or glass, symmetrical and creative' 
  },
  { 
    value: 'silhouette', 
    label: 'Bóng Ngược Sáng', 
    promptDescription: 'a dramatic silhouette shot against a bright light source or sunset, outlining the profiles of the couple' 
  },
  { 
    value: 'veil_shot', 
    label: 'Góc Voan Bay (Art)', 
    promptDescription: 'an artistic shot with a wedding veil flowing in the foreground or framing the face, dreamy and ethereal' 
  },
];

// --- BACKGROUNDS SPLIT INTO STUDIO & OUTDOOR ---

export const BACKGROUND_STUDIO: Option[] = [
  { 
    value: 'studio_clean_white', 
    label: 'Studio Phông Trắng', 
    promptDescription: 'a professional wedding studio shot with a seamless clean white background, high-key bright lighting, minimalist and modern fashion style' 
  },
  { 
    value: 'studio_elegant_grey', 
    label: 'Studio Phông Xám', 
    promptDescription: 'a sophisticated wedding studio portrait with a textured grey background, soft dramatic lighting, elegant and timeless look' 
  },
  { 
    value: 'studio_bold_red', 
    label: 'Studio Phông Đỏ (Art)', 
    promptDescription: 'an artistic wedding studio shot with a deep red background, bold and romantic atmosphere, high-contrast fashion editorial style' 
  },
  { 
    value: 'studio_black_white', 
    label: 'Studio Đen Trắng (B&W)', 
    promptDescription: 'a classic fine-art black and white studio portrait, high contrast, emphasizing textures and emotions' 
  },
  { 
    value: 'studio_classic_brown', 
    label: 'Studio Phông Nâu (Hàn Quốc)', 
    promptDescription: 'a warm brown or beige studio background, cozy and vintage Korean wedding style' 
  },
  { 
    value: 'studio_window_light', 
    label: 'Studio Cửa Sổ Nắng', 
    promptDescription: 'an indoor studio scene with a large window, natural sunlight streaming in, casting soft shadows, homey and intimate' 
  },
  { 
    value: 'studio_blue_pastel', 
    label: 'Studio Xanh Pastel', 
    promptDescription: 'a soft pastel blue studio background, fresh, youthful and airy atmosphere' 
  },
  { 
    value: 'korean_studio_white', 
    label: 'Studio Hàn Quốc (Setup)', 
    promptDescription: 'a clean, minimalist Korean wedding studio background, bright soft lighting, white walls, simple floral arrangements' 
  },
  { 
    value: 'studio_floral_wall', 
    label: 'Studio Tường Hoa', 
    promptDescription: 'a studio background completely covered in pastel roses and peonies, very romantic and feminine' 
  },
  { 
    value: 'studio_paper_art', 
    label: 'Studio Nghệ Thuật Giấy', 
    promptDescription: 'an artistic studio setup with giant paper flowers and abstract shapes, high-fashion concept' 
  },
  { 
    value: 'luxury_hall', 
    label: 'Sảnh Tiệc Luxury', 
    promptDescription: 'a magnificent luxury wedding ballroom with crystal chandeliers, fresh white flowers, and elegant decor' 
  },
  { 
    value: 'church_aisle', 
    label: 'Thánh Đường (Nhà Thờ)', 
    promptDescription: 'inside a grand cathedral with stained glass windows and a long aisle, holy and ceremonial atmosphere' 
  },
  { 
    value: 'altar_traditional', 
    label: 'Gia Tiên (Truyền Thống)', 
    promptDescription: 'a traditional Vietnamese wedding altar background with red and gold decorations, "Hy" character, solemn and cultural' 
  },
  { 
    value: 'penthouse_view', 
    label: 'Penthouse View City', 
    promptDescription: 'a luxury penthouse with floor-to-ceiling windows overlooking a city skyline at night, modern and rich vibe' 
  },
  { 
    value: 'library_classic', 
    label: 'Thư Viện Cổ Điển', 
    promptDescription: 'a grand old library with tall bookshelves and a rolling ladder, intellectual and vintage wedding concept' 
  },
];

export const BACKGROUND_OUTDOOR: Option[] = [
  // Vietnam
  { 
    value: 'golden_bridge_bana', 
    label: 'Bà Nà Hills (Cầu Vàng)', 
    promptDescription: 'standing on the iconic Golden Bridge (Cau Vang) at Ba Na Hills held by giant stone hands, amidst the clouds and mountains' 
  },
  { 
    value: 'halong_bay', 
    label: 'Vịnh Hạ Long (Du Thuyền)', 
    promptDescription: 'on a luxury cruise deck in Ha Long Bay, surrounded by thousands of limestone karst islands and emerald green water' 
  },
  { 
    value: 'landmark_81', 
    label: 'Sài Gòn (Landmark 81)', 
    promptDescription: 'a modern luxury wedding shot with the Landmark 81 skyscraper in the background, Ho Chi Minh City skyline at sunset' 
  },
  { 
    value: 'moc_chau_tea', 
    label: 'Đồi Chè Mộc Châu', 
    promptDescription: 'endless green tea hills in Moc Chau, misty morning atmosphere, fresh and natural' 
  },
  { 
    value: 'bau_trang_desert', 
    label: 'Bàu Trắng (Sa Mạc)', 
    promptDescription: 'white sand dunes in Bau Trang Mui Ne, looking like a vast desert, dramatic and cinematic lighting' 
  },
  { 
    value: 'dray_nur_waterfall', 
    label: 'Thác Nước Hùng Vĩ', 
    promptDescription: 'standing in front of a majestic waterfall like Dray Nur, powerful water flow, wild nature vibe' 
  },
  { 
    value: 'hanoi_old_quarter', 
    label: 'Phố Cổ Hà Nội', 
    promptDescription: 'a vintage street scene in Hanoi Old Quarter, cyclo, old yellow walls, tree-lined streets' 
  },
  { 
    value: 'my_khe_beach', 
    label: 'Biển Mỹ Khê (Đà Nẵng)', 
    promptDescription: 'a bright and sunny wedding shot at My Khe Beach Da Nang, with crystal clear blue water and white sand' 
  },
  { 
    value: 'phu_quoc_mediterranean', 
    label: 'Phú Quốc (Địa Trung Hải)', 
    promptDescription: 'the colorful Mediterranean Town (Sunset Town) in Phu Quoc with Italian-style architecture and clock tower' 
  },
  { 
    value: 'dalat_forest', 
    label: 'Rừng Thông Đà Lạt', 
    promptDescription: 'a romantic pine forest in Da Lat with morning mist and soft sunlight filtering through trees' 
  },
  { 
    value: 'hoan_kiem_autumn', 
    label: 'Hà Nội (Thu Lá Vàng)', 
    promptDescription: 'a romantic autumn setting at Hoan Kiem Lake, Hanoi with yellow leaves falling' 
  },
  { 
    value: 'hoi_an_lantern', 
    label: 'Hội An (Đêm Đèn Lồng)', 
    promptDescription: 'a magical night scene in Hoi An Ancient Town with glowing colorful lanterns and the river in the background' 
  },
  { 
    value: 'phu_quoc_sunset', 
    label: 'Biển Phú Quốc (Hoàng Hôn)', 
    promptDescription: 'a stunning beach sunset in Phu Quoc with golden hour light, white sand, and gentle waves' 
  },
  { 
    value: 'sapa_terrace', 
    label: 'Sapa (Ruộng Bậc Thang)', 
    promptDescription: 'a breathtaking view of Sapa rice terraces in the misty mountains, green and majestic nature background' 
  },
  { 
    value: 'trang_an', 
    label: 'Tràng An (Ninh Bình)', 
    promptDescription: 'a cinematic boat scene in Trang An, Ninh Binh with limestone karst mountains and green water' 
  },
  { 
    value: 'hue_citadel', 
    label: 'Đại Nội Huế', 
    promptDescription: 'the imperial citadel in Hue with ancient red walls and traditional architecture' 
  },

  // Global & Conceptual
  { 
    value: 'paris_eiffel', 
    label: 'Paris (Tháp Eiffel)', 
    promptDescription: 'a romantic balcony or garden view with the Eiffel Tower in Paris in the background' 
  },
  { 
    value: 'santorini', 
    label: 'Santorini (Hy Lạp)', 
    promptDescription: 'the iconic blue and white architecture of Santorini, Greece, with the Aegean Sea in the background' 
  },
  { 
    value: 'castle_fairytale', 
    label: 'Lâu Đài Cổ Tích', 
    promptDescription: 'a majestic European castle background with manicured gardens, fairytale wedding atmosphere' 
  },
  { 
    value: 'swiss_alps', 
    label: 'Thụy Sĩ (Núi Tuyết)', 
    promptDescription: 'a dramatic landscape in the Swiss Alps with snow-capped mountains and green meadows' 
  },
  { 
    value: 'venice_gondola', 
    label: 'Venice (Thuyền Gondola)', 
    promptDescription: 'riding a gondola in the canals of Venice, Italy, surrounded by historic buildings and water' 
  },
  { 
    value: 'maldives_villa', 
    label: 'Maldives (Cầu Gỗ)', 
    promptDescription: 'a wooden pier over crystal clear turquoise water in the Maldives, tropical paradise wedding' 
  },
  { 
    value: 'japan_cherry_blossom', 
    label: 'Nhật Bản (Hoa Anh Đào)', 
    promptDescription: 'a street in Kyoto filled with blooming pink cherry blossoms (Sakura), soft and romantic spring vibe' 
  },
  { 
    value: 'garden_gate_night', 
    label: 'Cổng Hoa Đêm (Fairy)', 
    promptDescription: 'an outdoor garden wedding at night with fairy lights strung in trees and a glowing floral arch' 
  },
  { 
    value: 'yacht_ocean', 
    label: 'Du Thuyền Sang Trọng', 
    promptDescription: 'on the deck of a luxury yacht in the middle of the ocean, wearing sunglasses, wind blowing' 
  },
];

// Combine for backward compatibility
export const ALL_BACKGROUNDS = [...BACKGROUND_STUDIO, ...BACKGROUND_OUTDOOR];
export const BACKGROUND_OPTIONS = ALL_BACKGROUNDS; 

// --- OUTFIT SPLIT INTO 2 CATEGORIES ---

// 1. CƯỚI TRUYỀN THỐNG (Áo Dài, Việt Phục, Đồ Gia Đình)
export const OUTFIT_TRADITIONAL: Option[] = [
  // --- SPECIAL OPTION ---
  {
    value: 'keep_original',
    label: '✨ Giữ Nguyên Trang Phục',
    promptDescription: 'wearing their original outfits from the source image, but enhanced with better lighting, fabric texture, and details'
  },
  
  // --- TRADITIONAL VIETNAMESE (AO DAI) ---
  { 
    value: 'aodai_red_gold', 
    label: 'Áo Dài Đỏ (Gấm/Thêu)', 
    promptDescription: 'a traditional bright red Vietnamese Ao Dai made of brocade or silk with gold embroidery and a Khan Dong' 
  },
  { 
    value: 'aodai_white_lotus', 
    label: 'Áo Dài Trắng (Sen)', 
    promptDescription: 'a pure white Ao Dai with lotus flower patterns, elegant, youthful and gentle' 
  },
  { 
    value: 'aodai_nhat_binh', 
    label: 'Việt Phục (Nhật Bình)', 
    promptDescription: 'traditional ancient Vietnamese Nhat Binh attire with intricate embroidery, historical royal vibe' 
  },
  { 
    value: 'aodai_ngu_than', 
    label: 'Áo Dài Ngũ Thân', 
    promptDescription: 'traditional Vietnamese five-panel Ao Dai (Ngu Than), loose fitting, modest and cultural' 
  },
  { 
    value: 'aodai_blue_green', 
    label: 'Áo Dài Xanh (Ngọc/Cổ Vịt)', 
    promptDescription: 'a elegant teal or emerald green Ao Dai, sophisticated and noble' 
  },
  { 
    value: 'aodai_double_happiness', 
    label: 'Áo Dài Song Hỷ', 
    promptDescription: 'red Ao Dai with the Double Happiness symbol (Song Hy) embroidered, traditional wedding ceremony style' 
  },
  { 
    value: 'groom_aodai_traditional', 
    label: 'Áo Dài Nam Truyền Thống', 
    promptDescription: 'a traditional male Ao Dai with circular patterns, cultural and ceremonial' 
  },
  { 
    value: 'groom_aodai_blue', 
    label: 'Áo Dài Nam (Xanh Dương)', 
    promptDescription: 'a traditional male Ao Dai in royal blue with gold patterns' 
  },
  
  // --- FOLK / CULTURAL ---
  { 
    value: 'couple_vintage_vietnam', 
    label: 'Việt Phục Cách Tân', 
    promptDescription: 'modernized Vietnamese traditional clothing (Viet Phuc), linen fabrics, earthy tones, rustic and artistic' 
  },
  { 
    value: 'couple_bib_apron', 
    label: 'Áo Yếm / Bà Ba (Dân Gian)', 
    promptDescription: 'traditional Vietnamese folk clothing, Ao Yem or Ao Ba Ba, rustic countryside setting' 
  },
  { 
    value: 'co_vien_pho', 
    label: 'Cổ Viên (Giao Lĩnh)', 
    promptDescription: 'ancient Vietnamese Cross-Collar Robe (Giao Linh), historical drama style' 
  },

  // --- FAMILY (PARENTS) ---
  {
    value: 'mother_velvet_aodai',
    label: 'Áo Dài Nhung (Mẹ)',
    promptDescription: 'an elegant dark velvet traditional Ao Dai for an elderly woman, noble and sophisticated'
  },
  {
    value: 'mother_silk_aodai',
    label: 'Áo Dài Lụa Tơ Tằm (Mẹ)',
    promptDescription: 'a premium silk Ao Dai for mother, soft colors like purple or gold, elegant'
  },
  {
    value: 'father_suit',
    label: 'Vest Trung Niên (Bố)',
    promptDescription: 'a formal, dignified dark suit for an elderly gentleman, classic and respectful'
  },
  {
    value: 'father_aodai',
    label: 'Áo Dài Nam (Bố)',
    promptDescription: 'a traditional formal Ao Dai for father, solemn and traditional'
  },
];

// 2. PRE-WEDDING / CONCEPT (Váy Cưới, Vest, Đồ Hiện Đại)
export const OUTFIT_PREWEDDING: Option[] = [
  // --- SPECIAL OPTION ---
  {
    value: 'keep_original',
    label: '✨ Giữ Nguyên Trang Phục',
    promptDescription: 'wearing their original outfits from the source image, but enhanced with better lighting, fabric texture, and details'
  },

  // --- BRIDE (GOWNS) ---
  { 
    value: 'wedding_dress_ballgown', 
    label: 'Váy Cưới Công Chúa', 
    promptDescription: 'a magnificent sparkling white ballgown wedding dress with a puffy skirt, lace details, and a tiara, princess style' 
  },
  { 
    value: 'wedding_dress_mermaid', 
    label: 'Váy Cưới Đuôi Cá', 
    promptDescription: 'a sexy and elegant white mermaid silhouette wedding dress that hugs the curves, intricate lace embroidery' 
  },
  { 
    value: 'wedding_dress_minimalist', 
    label: 'Váy Lụa Minimalist', 
    promptDescription: 'a sophisticated satin/silk minimalist wedding dress, sleek and modern, inspired by Korean fashion' 
  },
  { 
    value: 'wedding_dress_black', 
    label: 'Váy Cưới Đen (Cá Tính)', 
    promptDescription: 'a dramatic black wedding dress, gothic or high-fashion aesthetic, unique and bold' 
  },
  { 
    value: 'evening_gown_sparkle', 
    label: 'Đầm Dạ Hội (Lấp Lánh)', 
    promptDescription: 'a glamorous sparkling evening gown (gold or silver), red carpet style' 
  },
  { 
    value: 'wedding_dress_short', 
    label: 'Váy Cưới Ngắn (Modern)', 
    promptDescription: 'a chic short white wedding dress, playful and modern, showing off legs and heels' 
  },
  { 
    value: 'wedding_jumpsuit', 
    label: 'Jumpsuit Cưới (Cá Tính)', 
    promptDescription: 'a stylish white bridal jumpsuit with a blazer or cape, powerful and modern bride look' 
  },
  { 
    value: 'wedding_dress_boho', 
    label: 'Váy Boho Vintage', 
    promptDescription: 'a flowy lace bohemian wedding dress with bell sleeves, relaxed and natural style, flower crown compatible' 
  },

  // --- GROOM (SUITS/TUXEDO) ---
  { 
    value: 'groom_tuxedo_black', 
    label: 'Tuxedo Đen Cổ Điển', 
    promptDescription: 'a classic black tuxedo with a black bow tie and white pleated shirt, sharp and formal 007 style' 
  },
  { 
    value: 'groom_suit_beige', 
    label: 'Vest Màu Kem/Be', 
    promptDescription: 'a trendy beige or cream colored suit, soft and romantic Korean groom style' 
  },
  { 
    value: 'groom_suit_white', 
    label: 'Vest Trắng Hoàng Tử', 
    promptDescription: 'an all-white suit ensemble, looking like a prince, elegant and luxurious' 
  },
  { 
    value: 'groom_suit_pastel_blue', 
    label: 'Vest Xanh Pastel', 
    promptDescription: 'a soft pastel blue suit, youthful and fresh, suitable for beach or garden weddings' 
  },
  { 
    value: 'groom_suit_velvet', 
    label: 'Vest Nhung (Sang Trọng)', 
    promptDescription: 'a luxurious velvet suit jacket in deep burgundy or emerald green, rich and noble texture' 
  },
  { 
    value: 'groom_suit_checkered', 
    label: 'Vest Kẻ Caro (Vintage)', 
    promptDescription: 'a vintage-inspired checkered or plaid suit in brown or grey tones, retro gentleman look' 
  },

  // --- COUPLE CONCEPTS ---
  { 
    value: 'couple_school_uniform', 
    label: 'Đồng Phục Học Sinh', 
    promptDescription: 'wearing matching high school uniforms, nostalgic "first love" concept' 
  },
  { 
    value: 'couple_casual_white', 
    label: 'Áo Phông + Quần Jean', 
    promptDescription: 'casual pre-wedding look with matching white t-shirts and blue jeans, barefoot, simple and happy' 
  },
  { 
    value: 'couple_vintage_90s', 
    label: 'Retro HongKong 90s', 
    promptDescription: 'vintage 90s fashion, oversized blazers, patterned shirts, retro cinematic mood' 
  },
  { 
    value: 'couple_winter_coat', 
    label: 'Đồ Đông (Áo Măng Tô)', 
    promptDescription: 'wearing stylish winter coats and scarves, cozy and romantic winter love story' 
  },
  { 
    value: 'couple_beach_wear', 
    label: 'Đồ Đi Biển (Maxi/Sơ mi)', 
    promptDescription: 'flowing maxi dress for her and linen shirt for him, relaxed beach vacation vibe' 
  },
  { 
    value: 'couple_leather_jacket', 
    label: 'Áo Da (Cool Ngầu)', 
    promptDescription: 'wearing black leather jackets over wedding attire, cool, edgy, rock and roll wedding vibe' 
  },

  // --- KIDS ---
  {
    value: 'kids_flower_girl',
    label: 'Váy Phù Dâu Nhí',
    promptDescription: 'a cute, fluffy white or pastel dress for a little flower girl, looking adorable'
  },
  {
    value: 'kids_page_boy',
    label: 'Vest Công Tử Nhí',
    promptDescription: 'a miniature tuxedo or smart suit for a little boy, looking cute and formal'
  }
];

// Combine for lookup
export const ALL_OUTFITS = [...OUTFIT_TRADITIONAL, ...OUTFIT_PREWEDDING];
export const OUTFIT_OPTIONS = ALL_OUTFITS;

export const ACCESSORY_OPTIONS: Option[] = [
  { value: 'none', label: 'Không có', promptDescription: '' },
  
  // --- ADDED AS 2ND OPTION ---
  { value: 'bouquet_luxury_white', label: 'Hoa Cầm Tay (Luxury)', promptDescription: 'holding a medium-sized, proportionate premium white bridal bouquet with peonies and orchids, elegant and sophisticated' },
  
  // --- FLORAL & CLASSIC ---
  { value: 'bouquet_rose', label: 'Hoa Hồng Pastel', promptDescription: 'holding a delicate, proportionate bridal bouquet of pastel roses and greenery, not too big' },
  { value: 'bouquet_wildflower', label: 'Hoa Đồng Nội', promptDescription: 'holding a modest, rustic bouquet of wildflowers and dried grass, boho style' },
  { value: 'veil_long', label: 'Khăn Voan Dài', promptDescription: 'wearing a dramatic long wedding veil flowing softly in the wind' },
  { value: 'tiara_crystal', label: 'Vương Miện Pha Lê', promptDescription: 'wearing a small, sparkling crystal tiara on the head, princess vibe' },
  { value: 'flower_crown', label: 'Vòng Hoa Đội Đầu', promptDescription: 'wearing a delicate fresh flower crown on the head, fairy forest vibe' },
  { value: 'hand_fan_paper', label: 'Quạt Cầm Tay (Giấy)', promptDescription: 'holding a traditional paper folding fan, artistic and vintage' },
  { value: 'oil_paper_umbrella', label: 'Dù Giấy Dầu (Cổ Trang)', promptDescription: 'holding a traditional oil-paper umbrella, poetic and historical vibe' },
  { value: 'lantern_handheld', label: 'Đèn Lồng Cầm Tay', promptDescription: 'holding a glowing lantern, warm and magical atmosphere' },
  
  // --- PROPS ---
  { value: 'rings_box', label: 'Hộp Nhẫn Cưới', promptDescription: 'holding a small open velvet ring box showcasing wedding rings' },
  { value: 'champagne_toast', label: 'Ly Rượu Giao Bôi', promptDescription: 'holding slender, standard-sized elegant champagne flutes, making a toast, celebrating' },
  { value: 'wedding_vows', label: 'Sổ Lời Thề', promptDescription: 'holding a small vow book, reading emotional vows to each other' },
  { value: 'love_letter', label: 'Thư Tình (Love Letter)', promptDescription: 'holding a handwritten love letter or envelope, romantic and sentimental' },
  { value: 'balloons_pastel', label: 'Bóng Bay Pastel', promptDescription: 'holding a bunch of standard-sized pastel colored balloons, happy and playful' },
  { value: 'confetti_pop', label: 'Pháo Giấy', promptDescription: 'colorful confetti falling around, celebratory moment' },
  { value: 'sparklers', label: 'Pháo Sáng (Đêm)', promptDescription: 'holding small glowing sparklers at night, magical and warm lighting' },
  { value: 'smoke_bomb', label: 'Bom Khói Màu', promptDescription: 'holding colorful smoke bombs creating a dreamy artistic cloud effect' },
  
  // --- LIFESTYLE & FUN ---
  { value: 'sunglasses_black', label: 'Kính Râm Đen', promptDescription: 'wearing stylish, proportionate black sunglasses, cool and fun atmosphere' },
  { value: 'hat_fedora_beret', label: 'Mũ (Fedora/Beret)', promptDescription: 'wearing a stylish hat (Fedora or Beret), fashion forward' },
  { value: 'umbrella_clear', label: 'Dù Trong Suốt', promptDescription: 'holding a standard clear umbrella, romantic rain concept' },
  { value: 'vintage_camera', label: 'Máy Ảnh Film Cổ', promptDescription: 'holding a compact vintage film camera, taking photos of each other' },
  { value: 'guitar_acoustic', label: 'Đàn Guitar', promptDescription: 'playing a standard-sized acoustic guitar, artistic and musical vibe' },
  { value: 'violin_prop', label: 'Đàn Violin', promptDescription: 'holding a violin elegantly, classical music concept' },
  { value: 'picnic_basket', label: 'Giỏ Picnic', promptDescription: 'sitting with a small picnic basket and wine on a mat, relaxed date vibe' },
  { value: 'vintage_suitcase', label: 'Vali Cổ (Vintage)', promptDescription: 'sitting next to a brown vintage leather suitcase, travel wedding concept' },
  { value: 'pet_dog', label: 'Cún Cưng', promptDescription: 'posing with a small, cute pet dog wearing a tiny bow tie' },
  { value: 'pet_cat', label: 'Mèo Cưng', promptDescription: 'holding a cute cat, cozy and homey atmosphere' },
  
  // --- VEHICLES ---
  { value: 'vespa_scooter', label: 'Xe Vespa Cổ', promptDescription: 'sitting on or standing next to a vintage pastel Vespa scooter' },
  { value: 'bicycle_flower', label: 'Xe Đạp Giỏ Hoa', promptDescription: 'riding a vintage bicycle with a basket full of flowers' },
  { value: 'classic_car', label: 'Xe Mui Trần Cổ', promptDescription: 'leaning against a classic vintage convertible car, luxury retro style' },
];

// --- SECTION 5: BEAUTY / MAKEUP OPTIONS ---
export const BEAUTY_OPTIONS: Option[] = [
  // 1. Natural & Clean
  { 
    value: 'beauty_natural', 
    label: 'Tự Nhiên (Natural)', 
    promptDescription: 'natural makeup look, light foundation showing skin texture, soft neutral tones, fresh and pure, "no-makeup" makeup' 
  },
  { 
    value: 'beauty_korean', 
    label: 'Hàn Quốc (Căng Bóng)', 
    promptDescription: 'Korean style makeup, glass skin effect, dewy finish, gradient lips, peach or pink eye shadow, youthful' 
  },
  { 
    value: 'beauty_clean_girl', 
    label: 'Clean Girl (Minimalist)', 
    promptDescription: 'clean girl aesthetic, slicked back hair, fluffy brows, glossy lips, glowing healthy skin' 
  },
  
  // 2. Specific Tones
  { 
    value: 'beauty_peach', 
    label: 'Tone Cam Đào (Peach)', 
    promptDescription: 'monochromatic peach makeup look, coral blush, warm orange-pink eyeshadow, soft and sweet' 
  },
  { 
    value: 'beauty_pink_baby', 
    label: 'Tone Hồng Baby', 
    promptDescription: 'soft baby pink makeup, rosy cheeks, innocent doll-like look, cool toned pink lipstick' 
  },
  { 
    value: 'beauty_nude_latte', 
    label: 'Tone Nâu Tây (Latte)', 
    promptDescription: 'latte makeup trend, warm brown and beige tones, sophisticated monochromatic nude look, matte finish' 
  },
  { 
    value: 'beauty_sun_kissed', 
    label: 'Tone Bánh Mật (Sun-Kissed)', 
    promptDescription: 'sun-kissed bronzed makeup, warm glow, freckles optional, beachy vibe' 
  },
  
  // 3. Trending Styles
  { 
    value: 'beauty_thai', 
    label: 'Layout Thái (Sắc Sảo)', 
    promptDescription: 'Thai makeup style, bushy defined eyebrows, individual false lashes, soft contour, nude-orange lips, sharp and elegant' 
  },
  { 
    value: 'beauty_douyin', 
    label: 'Douyin (Trung Quốc)', 
    promptDescription: 'Douyin trend makeup, emphasis on glittery eyes, aegyosal (under eye fat), sharp eyeliner, blurry red lips, high contrast' 
  },
  { 
    value: 'beauty_japanese_igari', 
    label: 'Nhật Bản (Má Hồng Say)', 
    promptDescription: 'Japanese Igari style, heavy blush placed high under the eyes (drunk blush), glossy lips, cute and innocent' 
  },
  
  // 4. Glam & Evening
  { 
    value: 'beauty_western', 
    label: 'Tone Tây (Western Glam)', 
    promptDescription: 'Western glam makeup, heavy contour, cut crease eyeshadow, matte liquid lipstick, bold eyebrows, defined features' 
  },
  { 
    value: 'beauty_glam', 
    label: 'Dạ Hội (Full Glam)', 
    promptDescription: 'full evening glam, heavy shimmer, dramatic false lashes, highlighter, perfect coverage, red carpet ready' 
  },
  { 
    value: 'beauty_smokey', 
    label: 'Mắt Khói (Smokey Eyes)', 
    promptDescription: 'dramatic smokey eye makeup in charcoal or dark brown, nude lips, intense and sexy look' 
  },
  { 
    value: 'beauty_red_lip', 
    label: 'Son Đỏ Cổ Điển', 
    promptDescription: 'classic makeup with minimal eye makeup and bold, sharp red lips, timeless elegance' 
  },
  
  // 5. Stylized / Concept
  { 
    value: 'beauty_vintage', 
    label: 'Cổ Điển (Vintage 50s)', 
    promptDescription: 'vintage 1950s makeup, winged eyeliner, matte red lipstick, hollywood waves hair, porcelain skin' 
  },
  { 
    value: 'beauty_fairy', 
    label: 'Tiên Tử (Ethereal)', 
    promptDescription: 'ethereal fairy makeup, plenty of highlighter, pastel shimmer, maybe pearl stickers on face, dreamy' 
  },
  { 
    value: 'beauty_gothic', 
    label: 'Cá Tính (Gothic/Dark)', 
    promptDescription: 'moody dark makeup, dark berry or burgundy lips, sharp eyeliner, edgy alternative wedding style' 
  },
  
  // 6. Others
  { 
    value: 'beauty_baby_face', 
    label: 'Baby Face (Trẻ Trung)', 
    promptDescription: 'baby face makeup, emphasizing round eyes, minimal contour, looking younger and cute' 
  },
  { 
    value: 'beauty_men_grooming', 
    label: 'Nam (Lịch Lãm)', 
    promptDescription: 'natural men grooming, clean skin, neat eyebrows, concealed blemishes, handsome and sharp' 
  },
  { 
    value: 'beauty_men_idol', 
    label: 'Nam Idol (Hàn Quốc)', 
    promptDescription: 'K-pop idol style for men, slight eyeliner, tinted lip balm, pale flawless skin, styled hair' 
  },
];

export const ASPECT_RATIO_OPTIONS: AspectRatioOption[] = [
  { 
    value: '1:1', 
    label: 'Vuông (1:1)', 
    description: 'Avatar, Instagram',
    iconClass: 'aspect-square' 
  },
  { 
    value: '2:3', 
    label: 'Chân dung (2:3)', 
    description: 'Ảnh Cưới, Cổng',
    iconClass: 'aspect-[2/3]' 
  },
  { 
    value: '3:2', 
    label: 'Ngang (3:2)', 
    description: 'Album, Phóng lớn',
    iconClass: 'aspect-[3/2]' 
  },
  { 
    value: '16:9', 
    label: 'Rộng (16:9)', 
    description: 'Slide chiếu rạp',
    iconClass: 'aspect-video' 
  },
  { 
    value: '9:16', 
    label: 'Story (9:16)', 
    description: 'Tiktok, Reels',
    iconClass: 'aspect-[9/16]' 
  },
];
