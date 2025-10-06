// Lightweight testimonials section
import { memo } from 'react';

const TestimonialsSection = memo(({ testimonials }) => {
  if (!testimonials?.length) return null;

  return (
    <section className="py-12 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Khách Hàng Tin Tưởng
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <div key={index} className="bg-white dark:bg-slate-700 p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {testimonial.name}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{testimonial.position}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                &quot;{testimonial.content}&quot;
              </p>
              <div className="flex mt-3">
                {[...Array(testimonial.rating || 5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">
                    ⭐
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

TestimonialsSection.displayName = 'TestimonialsSection';

export default TestimonialsSection;
