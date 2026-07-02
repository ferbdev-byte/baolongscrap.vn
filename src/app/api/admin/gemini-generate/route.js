import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Hệ thống chưa được cấu hình GEMINI_API_KEY trong biến môi trường (.env.local). Vui lòng liên hệ Admin.',
        },
        { status: 500 }
      );
    }

    const { topic } = await req.json();

    if (!topic) {
      return NextResponse.json(
        { success: false, error: 'Vui lòng cung cấp chủ đề bài viết.' },
        { status: 400 }
      );
    }

    // Khởi tạo bên trong request handler để đảm bảo luôn lấy được env mới nhất (đặc biệt khi dev Next.js)
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    // Sử dụng model gemini-2.5-flash
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const prompt = `
      Bạn là một chuyên gia SEO và Content Marketing hàng đầu trong lĩnh vực Thu Mua Phế Liệu tại Việt Nam. 
      Nhiệm vụ của bạn là viết một bài blog chuẩn SEO về chủ đề sau cho website Bảo Long Scrap: "${topic}"

      YÊU CẦU BẮT BUỘC VỀ ĐỊNH DẠNG (STANDARD):
      1. Viết bằng tiếng Việt, giọng văn chuyên nghiệp, uy tín, thuyết phục khách hàng.
      2. NỘI DUNG PHẢI RẤT ĐẦY ĐỦ VÀ CHI TIẾT (Tối thiểu 800 chữ). Phân tích sâu, giải thích rõ ràng, chấm phẩy chuẩn xác, có nhấn nhá in đậm/in nghiêng những từ khóa quan trọng. Tránh viết ngắn gọn hời hợt.
      3. Định dạng nội dung (content) bằng Markdown chuẩn theo cấu trúc sau:
         - Bắt đầu bằng 1 thẻ H5 (#####) chứa tóm tắt bài viết (Meta description).
         - Tiếp theo là 1 thẻ H1 (#) chứa tiêu đề chính của bài viết.
         - Sử dụng các thẻ H2 (##), H3 (###) cho các phần thân bài.
         - Phần cuối cùng LUÔN LUÔN là phần liên hệ chính xác như sau:
         
         ## Liên hệ với công ty Bảo Long Scrap
         Hotline: (+84) 87.6789.252
         Website: [https://baolongscrap.vn/](https://baolongscrap.vn/)
         Email: info@baolongscrap.vn
         Mã Số Thuế : 1702260628
         Địa chỉ: A17-36A Khu Nam An Hòa, Rạch Giá, An Giang.

      4. Tạo một ảnh minh họa bằng AI bằng cách dịch chủ đề sang tiếng Anh (khoảng 3-5 từ khóa, cách nhau bằng dấu %20) và điền vào URL sau: 
         https://image.pollinations.ai/prompt/[TỪ_KHÓA_TIẾNG_ANH]?width=1200&height=630&nologo=true
         (Ví dụ nếu chủ đề là thu mua đồng: https://image.pollinations.ai/prompt/copper%20scrap%20recycling?width=1200&height=630&nologo=true)

      5. TRẢ VỀ ĐÚNG ĐỊNH DẠNG JSON sau (Đảm bảo escape các ký tự đặc biệt trong JSON):
      {
        "title": "Tiêu đề bài viết hấp dẫn, chứa từ khóa chính, giật tít, tối đa 65 ký tự",
        "description": "Đoạn meta description chuẩn SEO, tóm tắt ý chính, kích thích click, chứa từ khóa, tối đa 150 ký tự",
        "tags": "từ khóa 1, từ khóa 2, thu mua phế liệu, từ khóa 4",
        "image": "URL ảnh minh họa pollinations.ai ở bước 4",
        "content": "Nội dung bài viết chi tiết, đầy đủ dấu câu, in đậm, Markdown chuẩn theo cấu trúc yêu cầu..."
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse kết quả trả về từ dạng chuỗi sang Object
    const data = JSON.parse(text);

    return NextResponse.json({
      success: true,
      data: data,
    });
  } catch (error) {
    console.error('Gemini Generate Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Đã xảy ra lỗi khi giao tiếp với AI.' },
      { status: 500 }
    );
  }
}
