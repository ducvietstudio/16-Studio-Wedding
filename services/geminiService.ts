

import { GoogleGenAI } from "@google/genai";

// Helper to convert File to Base64
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Helper to add watermark to the image
const addBrandWatermark = async (base64Image: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        resolve(base64Image); // Fallback if context fails
        return;
      }

      // 1. Draw original image
      ctx.drawImage(img, 0, 0);

      // 2. Configure Logo Text
      // Increase size slightly (approx 2.8% of width) for better visibility
      const fontSize = Math.max(20, Math.floor(img.width * 0.028)); 
      // Use 'Times New Roman' or serif for a more professional/luxury Wedding look
      ctx.font = `bold ${fontSize}px 'Times New Roman', serif`; 
      
      const text = "16 STUDIO WEDDING";
      const paddingX = Math.floor(img.width * 0.03); // 3% padding from left
      const paddingY = Math.floor(img.width * 0.03) + fontSize; // Position from top

      // 3. Draw Text Shadow/Outline (Backdrop for visibility)
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.7)"; // Darker shadow for better contrast
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
      
      ctx.fillStyle = "rgba(255, 255, 255, 0.95)"; // Bright white
      // Draw text in Uppercase for professional look
      ctx.fillText(text.toUpperCase(), paddingX, paddingY);
      
      // Optional: Add a thin underline for style
      const textWidth = ctx.measureText(text.toUpperCase()).width;
      ctx.fillRect(paddingX, paddingY + (fontSize * 0.2), textWidth, Math.max(1, fontSize * 0.05));
      
      ctx.restore();

      // Return the new image as data URL
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(base64Image); // Fallback on error
    img.src = base64Image;
  });
};

export const generateProfessionalImage = async (
  imageFile: File,
  bgDescription: string,
  outfitDescription: string,
  accessoryDescription: string,
  compositionDescription: string,
  subjectCountDescription: string,
  beautyDescription: string,
  customPrompt: string,
  aspectRatio: string = "1:1",
  imageSize: '1K' | '2K' | '4K' | '6K' = '1K',
  isVip: boolean = false
): Promise<string[]> => {
  // We read the API key inside the function to ensure we get the latest one 
  // if the user has just selected it via window.aistudio.openSelectKey()
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    throw new Error("API Key is missing. Please ensure you have selected a key.");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });
  const imagePart = await fileToGenerativePart(imageFile);
  
  // Use 'gemini-3-pro-image-preview' for 2K/4K/6K resolutions, otherwise use Flash for 1K
  const isHighRes = imageSize !== '1K';
  const model = isHighRes ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

  // Map UI aspect ratios to API supported aspect ratios
  let apiAspectRatio = aspectRatio;
  if (aspectRatio === '2:3') apiAspectRatio = '3:4';
  if (aspectRatio === '3:2') apiAspectRatio = '4:3';

  // Function to generate a single image
  const generateSingleImage = async (variationSeed: number): Promise<string | null> => {
    // Add extra detail instructions for 6K requests
    const detailLevel = imageSize === '6K' ? "EXTREME DETAIL" : "HIGH DETAIL";

    const prompt = `
      Transform this reference image into a ${detailLevel}, high-end, romantic wedding photography masterpiece.
      
      INSTRUCTIONS:
      1. Keep the facial features, likeness, and happiness of the people in the reference image EXACTLY the same.
      2. SUBJECT COUNT: The image must feature ${subjectCountDescription}.
      3. ATTIRE: Dress the subjects in: ${outfitDescription}. Ensure fabrics look luxurious (silk, lace, velvet).
      4. SETTING: Place them in this wedding venue/scenery: ${bgDescription}.
      5. FRAMING: Apply this composition: ${compositionDescription}.
      6. ACCESSORIES: Include these details: ${accessoryDescription}.
      7. BEAUTY & MAKEUP: Apply this beauty style: ${beautyDescription}.
      8. CUSTOM REQUESTS: ${customPrompt || "None"}.
      9. LIGHTING & MOOD: Create a dreamy, romantic atmosphere with soft, flattering lighting. Use bokeh effects where appropriate.
      10. The final image should look like it was taken by a professional wedding photographer using high-end gear (Resolution target: ${imageSize}).
      11. OBJECT SCALING: All handheld accessories (bouquets, glasses, phones, etc.) must be realistic in size and proportionate to the person. Avoid oversized objects.
      
      COMPOSITION RULES (CRITICAL):
       - Target Aspect Ratio: ${aspectRatio}.
       - Analyze gaze direction. If looking sideways, use Rule of Thirds.
       - Variation Seed: ${variationSeed} (Create a slightly different artistic interpretation).

      Output ONLY the generated image.
    `;

    try {
      const config: any = {
        imageConfig: {
          aspectRatio: apiAspectRatio,
        }
      };

      // Add imageSize config only for the Pro model
      if (isHighRes) {
        // API usually accepts '1K', '2K', or '4K'. 
        // For '6K', we send '4K' (max supported) but rely on prompt for extra detail.
        config.imageConfig.imageSize = imageSize === '2K' ? '2K' : '4K';
      }

      const response = await ai.models.generateContent({
        model: model,
        contents: {
          parts: [imagePart, { text: prompt }]
        },
        config: config
      });

      const parts = response.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
      return null;
    } catch (error) {
      console.warn("Single image generation failed", error);
      return null;
    }
  };

  // Generate 3 images in parallel
  const promises = [1, 2, 3].map(seed => generateSingleImage(seed));
  
  const results = await Promise.all(promises);
  
  // Filter out any failed requests (nulls)
  const validImages = results.filter((img): img is string => img !== null);

  if (validImages.length === 0) {
    throw new Error("Failed to generate images. Please try again.");
  }

  // If VIP user, skip watermark
  if (isVip) {
    return validImages;
  }

  // Apply "16 Studio Wedding" Watermark to all images for non-VIP users
  const watermarkedImages = await Promise.all(
    validImages.map(img => addBrandWatermark(img))
  );

  return watermarkedImages;
};