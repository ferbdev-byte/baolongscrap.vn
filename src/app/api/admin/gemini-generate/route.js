import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Extend Vercel serverless function timeout to 60s (default is 10s on Hobby plan)
// Gemini generating 800+ word articles can take 30-60 seconds
export const maxDuration = 60;

/**
 * Safely parse JSON from Gemini response.
 * Gemini sometimes wraps JSON in ```json ... ``` markdown blocks even when
 * responseMimeType is set. Strip those fences before parsing.
 */
function safeParseJSON(text) {
  let cleaned = text.trim();

  // Strip ```json ... ``` or ``` ... ``` code fences
  const fenceMatch = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }

  return JSON.parse(cleaned);
}

export async function POST(req) {
  // --- Guard: API key must be present ---
  if (!process.env.GEMINI_API_KEY) {
    console.error('[gemini-generate] GEMINI_API_KEY is not set');
    return NextResponse.json(
      {
        success: false,
        error:
          'Hệ thống chưa được cấu hình GEMINI_API_KEY. Vui lòng kiểm tra biến môi trường trên Vercel (Settings → Environment Variables) và redeploy.',
      },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { topic } = body;

    if (!topic?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Vui lòng cung cấp chủ đề bài viết.' },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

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

      5. TRẢ VỀ ĐÚNG ĐỊNH DẠNG JSON sau (KHÔNG bọc trong markdown code fence, chỉ trả raw JSON thuần túy):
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

    // Safely parse — handles both raw JSON and markdown-wrapped JSON
    let data;
    try {
      data = safeParseJSON(text);
    } catch (parseErr) {
      console.error('[gemini-generate] JSON parse failed. Raw text:', text.slice(0, 500));
      return NextResponse.json(
        {
          success: false,
          error: 'AI trả về định dạng không hợp lệ. Vui lòng thử lại.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('[gemini-generate] Error:', error);

    // Provide user-friendly messages for common Gemini API errors
    let userMessage = 'Đã xảy ra lỗi khi giao tiếp với AI. Vui lòng thử lại.';
    if (error.message?.includes('API_KEY_INVALID') || error.message?.includes('401')) {
      userMessage = 'GEMINI_API_KEY không hợp lệ. Vui lòng kiểm tra lại API Key trên Vercel.';
    } else if (error.message?.includes('quota') || error.message?.includes('429')) {
      userMessage = 'Đã vượt quá giới hạn API Gemini. Vui lòng thử lại sau ít phút.';
    } else if (
      error.message?.includes('503') ||
      error.message?.includes('overloaded') ||
      error.message?.includes('504')
    ) {
      userMessage = 'Gemini AI đang quá tải (hoặc Timeout). Vui lòng thử lại sau.';
    }

    // Tạm thời hiển thị cả raw error để debug
    const finalError = `${userMessage} (Chi tiết: ${error.message})`;

    return NextResponse.json({ success: false, error: finalError }, { status: 500 });
  }
}
