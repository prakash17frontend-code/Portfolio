import React, { useState } from "react";
import { Mail, Phone, Send, Linkedin } from "lucide-react";

export const Contact = () => {
  const [result, setResult] = useState("");
  const [isSending, setIsSending] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "c204636b-9d2b-43fb-a560-fff5f051c7fa");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setResult("Message Sent! ✅");
        event.target.reset();
      } else {
        setResult("Error: " + data.message);
      }
    } catch (error) {
      setResult("Submit failed. Check connection.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 glass p-10 rounded-3xl border border-white/10">
          
          {/* Left Side: Your Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-white mb-4">Contact Information</h2>
              <p className="text-gray-400">Feel free to reach out directly via email, phone, or LinkedIn.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <div className="p-3 bg-primary/10 rounded-lg"><Mail className="text-primary" /></div>
                <div>
                  <p className="text-sm text-gray-500">Email Me</p>
                  <p className="font-medium">prakash17frontend@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-white">
                <div className="p-3 bg-primary/10 rounded-lg"><Phone className="text-primary" /></div>
                <div>
                  <p className="text-sm text-gray-500">Call Me</p>
                  <p className="font-medium">7010169614</p>
                </div>
              </div>

              
              <div className="flex items-center gap-4 text-white">
                <div className="p-3 bg-primary/10 rounded-lg"><Linkedin className="text-primary" /></div>
                <div>
                  <p className="text-sm text-gray-500">LinkedIn</p>
                  <a 
                    href="https://www.linkedin.com/in/prakash-k-2163333a6/" // 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-medium hover:text-primary transition-colors"
                  >
                    Connect with me
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: The Form */}
          <form onSubmit={onSubmit} className="space-y-4">
            <input type="text" name="name" placeholder="Your Name" required className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-primary" />
            <input type="email" name="email" placeholder="Your Email" required className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-primary" />
            <textarea name="message" placeholder="Your Message" rows="4" required className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-primary resize-none"></textarea>
            
            <button type="submit" disabled={isSending} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:opacity-80 transition-all flex items-center justify-center gap-2">
              {isSending ? "Sending..." : "Send Message"} <Send size={18} />
            </button>
            {result && <p className="text-center text-primary mt-2">{result}</p>}
          </form>

        </div>
      </div>
    </section>
  );
};