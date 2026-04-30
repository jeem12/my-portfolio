"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Mail, Github, Linkedin } from "lucide-react"
import emailjs from 'emailjs-com'
import toast, { Toaster } from 'react-hot-toast' // Import Toast

const socialLinks = [
  { icon: Github, href: "https://github.com/jeem12", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/johnmarkescobar/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:johnmarkescobar0912@gmail.com", label: "Email" },
]

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mapping fields to your template variables
    const templateParams = {
      name: formState.name,
      email: formState.email, // Matches {{reply_to}} for your auto-reply
      message: formState.message,
    };

    // Use toast.promise for a high-end engineering feel
    toast.promise(
      emailjs.send(
        'service_y3ngtfr',
        'template_qjr857p',
        templateParams,
        'v2qzYNubvwuQ-7iFZ'
      ),
      {
        loading: 'Sending message...',
        success: () => {
          setFormState({ name: '', email: '', message: '' });
          return 'Message sent successfully!';
        },
        error: 'Failed to send. Please try again.',
      },
      {
        // Custom styling to match your palette (image_4.png)
        style: {
          minWidth: '250px',
          background: '#3A445D', // Twilight Indigo
          color: '#FCDEBE',      // Soft Apricot
          border: '1px solid #5E5768',
        },
        success: {
          duration: 5000,
          iconTheme: {
            primary: '#FCDEBE',
            secondary: '#3A445D',
          },
        },
      }
    );
  }

  return (
    <>
      {/* 
        This is the container for the toasts. 
        Place it once in your component or at the root of your App. 
      */}
      <Toaster position="bottom-right" reverseOrder={false} />

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info (No changes needed here) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {"Let's work together"}
          </h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {"I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!"}
          </p>
          
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <motion.input
              type="text"
              required
              placeholder="Your Name"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-card/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              whileFocus={{ scale: 1.01 }}
            />
          </div>
          
          <div>
            <motion.input
              type="email"
              required
              placeholder="Your Email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-card/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              whileFocus={{ scale: 1.01 }}
            />
          </div>
          
          <div>
            <motion.textarea
              required
              placeholder="Your Message"
              rows={5}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-card/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
              whileFocus={{ scale: 1.01 }}
            />
          </div>
          
          <motion.button
            type="submit"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message
            <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </motion.form>
      </div>
    </>
  )
}