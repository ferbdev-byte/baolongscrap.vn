import { NextResponse } from 'next/server';
import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import { withRoleAuth } from '@/src/lib/auth/admin';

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

export const POST = withRoleAuth(
  async req => {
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

      const schema = {
        type: SchemaType.OBJECT,
        properties: {
          title: {
            type: SchemaType.STRING,
            description: 'Tiêu đề bài viết hấp dẫn, giật tít, chứa từ khóa, tối đa 65 ký tự',
          },
          description: {
            type: SchemaType.STRING,
            description:
              'Đoạn meta description chuẩn SEO, tóm tắt ý chính, kích thích click, tối đa 150 ký tự',
          },
          tags: {
            type: SchemaType.STRING,
            description:
              'Các từ khóa phân cách bằng dấu phẩy. Ví dụ: từ khóa 1, từ khóa 2, thu mua phế liệu',
          },
          image_prompt: {
            type: SchemaType.STRING,
            description:
              'Câu prompt tiếng Anh chi tiết để vẽ ảnh bìa minh họa thật xuất sắc cho bài viết. Mô tả RẤT CHI TIẾT, sống động, chân thực, mang tính nhiếp ảnh chuyên nghiệp (Photorealistic, cinematic lighting, 8k, highly detailed). KHÔNG ĐƯỢC có chữ (text/typography) xuất hiện trong bức ảnh.',
          },
          content: {
            type: SchemaType.STRING,
            description:
              'Nội dung bài viết chi tiết bằng chuẩn Markdown. BẮT BUỘC KHÔNG CÓ THẺ H1 (#). Chỉ dùng thẻ H2 (##) và H3 (###). Phần liên hệ cuối bài viết phải có thông tin công ty.',
          },
        },
        required: ['title', 'description', 'tags', 'image_prompt', 'content'],
      };

      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: schema,
        },
      });

      const prompt = `
      Bạn là một Chuyên gia SEO (SEO Expert) và Senior Copywriter hàng đầu trong lĩnh vực Thu Mua Phế Liệu và Công nghiệp tái chế tại Việt Nam.
      Nhiệm vụ của bạn là viết một bài blog chuẩn SEO Masterclass về chủ đề: "${topic}" cho website Bảo Long Scrap.

      THÔNG TIN CỐT LÕI CỦA CÔNG TY (BẢO LONG SCRAP DNA - HÃY DÙNG LÀM TÀI LIỆU THAM KHẢO):
      - Dịch vụ: Thu mua phế liệu (sắt, đồng, nhôm, inox, chì, vải, nhựa, giấy, máy móc cũ, xác nhà xưởng, tàu bè).
      - Khu vực: Khắp các tỉnh ĐBSCL (Đồng bằng sông Cửu Long) và TP.HCM.
      - Ưu điểm cạnh tranh (Cam kết): Thu mua giá cao hơn thị trường 10-30%, không ép giá, có hoa hồng cao cho người giới thiệu, đội ngũ bốc xếp chuyên nghiệp, dọn dẹp kho bãi sạch sẽ miễn phí sau khi thu mua, thanh toán tiền mặt/chuyển khoản 1 lần duy nhất ngay tại chỗ.

      YÊU CẦU BẮT BUỘC VỀ NỘI DUNG VÀ VĂN PHONG (COPYWRITING RULES):
      1. Kỹ thuật viết: Áp dụng công thức PAS (Problem - Agitate - Solve) cho phần mở bài. Tuyệt đối KHÔNG dùng các câu sáo rỗng như "Trong thời đại hiện nay", "Có thể nói", "Nhìn chung". Hành văn sắc bén, đi thẳng vào vấn đề.
      2. Tính chuyên sâu: NỘI DUNG PHẢI DÀI VÀ CHI TIẾT (Tối thiểu 1000 chữ). Phải đưa ra các VÍ DỤ THỰC TẾ, hoặc các giả định logic (ví dụ: "giá đồng đỏ phế liệu hiện nay dao động từ...", "quy trình phân loại nhôm..."). Sử dụng danh sách (bullet points) hoặc bảng (table) nếu cần để bài viết sinh động.
      3. In đậm các từ khóa quan trọng và các con số/lợi ích để người đọc dễ quét (skim).

      YÊU CẦU BẮT BUỘC VỀ ĐỊNH DẠNG (MARKDOWN STANDARD):
      1. Định dạng nội dung (content) bằng Markdown thuần túy. TUYỆT ĐỐI KHÔNG escape các ký tự xuống dòng (không dùng \\n), hãy để nguyên cấu trúc đoạn văn bình thường.
      2. Tuyệt đối KHÔNG tự sinh thẻ H1 (# Tiêu đề) bên trong nội dung (vì website đã có sẵn H1 rồi). Chỉ dùng H2 (##) và H3 (###).
      3. Mở bài KHÔNG cần viết tiêu đề. Bắt đầu ngay bằng nội dung đoạn văn.
      4. Phần cuối cùng LUÔN LUÔN là phần liên hệ (giữ nguyên định dạng này):
         
         ## Liên hệ với công ty Bảo Long Scrap
         - **Hotline**: (+84) 87.6789.252
         - **Website**: [https://baolongscrap.vn/](https://baolongscrap.vn/)
         - **Email**: info@baolongscrap.vn
         - **Mã Số Thuế**: 1702260628
         - **Địa chỉ**: A17-36A Khu Nam An Hòa, Rạch Giá, An Giang.
    `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Safely parse — handles both raw JSON and markdown-wrapped JSON
      let data;
      try {
        data = safeParseJSON(text);

        if (data.image_prompt) {
          const encodedPrompt = encodeURIComponent(data.image_prompt);
          // Added model=flux to natively support 1200x630 resolution without stretching/distortion
          data.image = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1200&height=630&model=flux&nologo=true`;
          delete data.image_prompt;
        }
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
  },
  ['admin', 'super_admin']
);
