import { useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Loader2, Image as ImageIcon, Sparkles, CheckCircle2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const ROOM_TYPES = ['Living Room', 'Bedroom', 'Kitchen', 'Office'];
const DESIGN_STYLES = ['Minimalist', 'Luxury', 'Modern', 'Industrial'];

export default function DesignGenerator() {
  const [image, setImage] = useState<string | null>(null);
  const [roomType, setRoomType] = useState<string>('');
  const [designStyle, setDesignStyle] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ image: string | null, description: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null); // Reset result when new image is uploaded
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image || !roomType || !designStyle) {
      setError('Please provide an image, room type, and design style.');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      // Extract base64 data and mime type
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      // 1. Generate text description of the redesign
      const textPrompt = `You are an expert interior designer. Analyze this image of a room. 
      The user wants to redesign it as a ${roomType} in a ${designStyle} style.
      Provide a very short, concise, and easy-to-read summary of the transformation (maximum 3 to 4 sentences). 
      Focus only on the most impactful changes to furniture, color palette, and lighting. 
      Keep it simple, elegant, and highly readable. Do not use complex markdown headings.`;

      const textResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType } },
            { text: textPrompt }
          ]
        }
      });

      // 2. Edit the image using gemini-2.5-flash-image
      const imagePrompt = `Redesign this room as a ${roomType} in a ${designStyle} style. Keep the original architecture (walls, windows, doors) intact but add appropriate furniture, decor, and lighting.`;
      
      let generatedImageUrl = null;
      try {
        const imageResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [
              { inlineData: { data: base64Data, mimeType } },
              { text: imagePrompt }
            ]
          }
        });

        for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            generatedImageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      } catch (imgErr) {
        console.error("Image generation failed:", imgErr);
        // We can still show the text description even if image gen fails
      }

      setResult({
        description: textResponse.text || 'No description generated.',
        image: generatedImageUrl
      });

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during generation.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white rounded-2xl shadow-xl shadow-stone-200/50 border border-stone-100 p-8 md:p-12">
        
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-stone-900 mb-3">Upload Your Space</h2>
          <p className="text-stone-500 font-light tracking-wide">Start your design journey</p>
        </div>

        {/* Upload Area */}
        <div 
          className={`mb-12 border border-dashed border-stone-300 rounded-xl text-center cursor-pointer hover:bg-stone-50 transition-colors relative overflow-hidden group ${!image ? 'p-12' : ''}`}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />
          
          {image ? (
            <div className="relative w-full bg-stone-100">
              <img src={image} alt="Uploaded space" className="w-full max-h-[500px] object-contain opacity-90 group-hover:opacity-40 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm flex items-center gap-2 text-stone-800 font-medium tracking-wide text-sm uppercase">
                  <Upload className="w-4 h-4" />
                  Change Image
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-stone-500">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4 text-stone-600">
                <ImageIcon className="w-6 h-6" />
              </div>
              <p className="font-medium text-stone-800 font-serif text-xl mb-2">Click to upload your image</p>
              <p className="text-xs tracking-widest uppercase text-stone-400">PNG, JPG up to 10MB</p>
            </div>
          )}
        </div>

        {/* Preferences */}
        <div className="space-y-10 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px bg-stone-200 flex-1"></div>
              <h3 className="text-sm font-semibold tracking-widest uppercase text-stone-400">Design Preferences</h3>
              <div className="h-px bg-stone-200 flex-1"></div>
            </div>
            
            <p className="text-sm font-medium text-stone-800 mb-4">Select Room Type</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {ROOM_TYPES.map(type => (
                <button
                  key={type}
                  onClick={() => setRoomType(type)}
                  className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                    roomType === type 
                      ? 'border-stone-900 bg-stone-900 text-white shadow-md' 
                      : 'border-stone-200 text-stone-600 hover:border-stone-400 hover:bg-stone-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-stone-800 mb-4">Select Design Style</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {DESIGN_STYLES.map(style => (
                <button
                  key={style}
                  onClick={() => setDesignStyle(style)}
                  className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                    designStyle === style 
                      ? 'border-stone-900 bg-stone-900 text-white shadow-md' 
                      : 'border-stone-200 text-stone-600 hover:border-stone-400 hover:bg-stone-50'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-50 text-red-800 rounded-lg text-sm font-medium border border-red-100 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            {error}
          </div>
        )}

        {/* Action Button */}
        <div className="text-center mt-12">
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !image || !roomType || !designStyle}
            className={`px-10 py-4 rounded-full font-medium text-sm tracking-widest uppercase flex items-center justify-center gap-3 mx-auto transition-all w-full md:w-auto min-w-[280px] ${
              isGenerating || !image || !roomType || !designStyle
                ? 'bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200'
                : 'bg-stone-900 hover:bg-stone-800 text-white shadow-xl shadow-stone-200 hover:-translate-y-0.5'
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing Space...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Design
              </>
            )}
          </button>
        </div>

      </div>

      {/* Results Section */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 bg-white rounded-2xl shadow-xl shadow-stone-200/50 border border-stone-100 overflow-hidden"
          >
            <div className="p-8 md:p-12 border-b border-stone-100 bg-[#fcfbf9] text-center">
              <h3 className="text-3xl font-serif text-stone-900 mb-2">Your Design Concept</h3>
              <p className="text-sm text-stone-500 tracking-widest uppercase">Curated by AI</p>
            </div>
            
            <div className="p-8 md:p-12">
              {result.image && (
                <div className="mb-16">
                  <div className="flex items-center gap-4 mb-8">
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest">Visual Concept</h4>
                    <div className="h-px bg-stone-200 flex-1"></div>
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-2xl border border-stone-200">
                    <img src={result.image} alt="Generated Design" className="w-full h-auto" />
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-4 mb-8">
                  <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest">Design Analysis</h4>
                  <div className="h-px bg-stone-200 flex-1"></div>
                </div>
                <div className="prose prose-stone max-w-none font-light leading-relaxed">
                  {/* Simple markdown rendering for the description */}
                  {result.description.split('\n').map((line, i) => {
                    const cleanLine = line.replace(/^###\s|^##\s|^#\s/, '');
                    
                    if (line.startsWith('### ')) return <h4 key={i} className="text-xl font-serif text-stone-900 mt-6 mb-3">{cleanLine}</h4>;
                    if (line.startsWith('## ')) return <h3 key={i} className="text-2xl font-serif text-stone-900 mt-8 mb-4">{cleanLine}</h3>;
                    if (line.startsWith('# ')) return <h2 key={i} className="text-3xl font-serif text-stone-900 mt-10 mb-6">{cleanLine}</h2>;
                    
                    const isListItem = line.startsWith('* ') || line.startsWith('- ');
                    const textContent = isListItem ? line.substring(2) : line;
                    
                    const parts = textContent.split(/(\*\*.*?\*\*)/g);
                    const formattedLine = parts.map((part, index) => {
                      if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={index} className="font-medium text-stone-800">{part.slice(2, -2)}</strong>;
                      }
                      return part;
                    });

                    if (isListItem) return <li key={i} className="ml-4 mb-2 text-stone-600 flex items-start"><span className="mr-2">•</span><span>{formattedLine}</span></li>;
                    if (line.trim() === '') return <div key={i} className="h-2"></div>;
                    return <p key={i} className="mb-4 text-stone-600">{formattedLine}</p>;
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
