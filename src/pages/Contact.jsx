
import emailjs from '@emailjs/browser'
import { useRef, useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Send
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Contact() {
  const formRef = useRef(null)
const [sending, setSending] = useState(false)
const [status, setStatus] = useState('')


const sendEmail = async (e) => {
  e.preventDefault()

  if (!formRef.current) return

  setSending(true)
  setStatus('Sending your message...')

  try {
    const response = await emailjs.sendForm(
      'service_4zkmpzj',
      'template_77btyty',
      formRef.current,
      {
        publicKey: 'MFG1umFl2KTF0mRyA'
      }
    )

    if (response.status === 200) {
      formRef.current.reset()

      setStatus('Thank you! Your message has been sent successfully.')
    }

  } catch (error) {
   console.error('EmailJS Error Details:', {
  status: error.status,
  text: error.text
})

    setStatus('Failed to send your message. Please try again.')

  } finally {
    setSending(false)
  }
}




  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-16 py-32">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-[0.3em] text-sm font-semibold">
            GET IN TOUCH
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Let's <span className="text-cyan-400">Connect.</span>
          </h1>

          <p className="text-slate-400 mt-5 max-w-xl mx-auto">
            Have an opportunity, project or just want to connect?
            Feel free to reach out.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="space-y-6">

            <h2 className="text-2xl font-bold mb-8">
              Contact Information
            </h2>

            <a href="mailto:chambharepritam98@gmail.com"
              className="flex items-center gap-5 p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/50 transition">
              <Mail className="text-cyan-400" size={26} />
              <div>
                <p className="text-slate-500 text-sm">Email</p>
                <p className="font-medium break-all">
                  chambharepritam98@gmail.com
                </p>
              </div>
            </a>

            <div className="flex items-center gap-5 p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
              <Phone className="text-cyan-400" size={26} />
              <div>
                <p className="text-slate-500 text-sm">Phone</p>
                <p className="font-medium">+91 7620552809</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
              <MapPin className="text-cyan-400" size={26} />
              <div>
                <p className="text-slate-500 text-sm">Location</p>
                <p className="font-medium">Nagpur, Maharashtra, India</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-5">

              <a
                href="https://github.com/Pritam7620"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-4 rounded-xl border border-white/10 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
              >
                <FaGithub size={23}  />
              </a>

              <a
                href="https://www.linkedin.com/in/pritam-chambhare-3414a2357"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-4 rounded-xl border border-white/10 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
              >
                <FaLinkedin size={23}  />
              </a>

            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">

            <h2 className="text-2xl font-bold mb-7">
              Send Me a Message
            </h2>

            <form
  ref={formRef}
  onSubmit={sendEmail}
  className="space-y-5"
>

              <div>
                <label className="text-sm text-slate-300">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full mt-2 p-4 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-sm text-slate-300">Your Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full mt-2 p-4 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-sm text-slate-300">Subject</label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Enter subject"
                  className="w-full mt-2 p-4 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-sm text-slate-300">Message</label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder="Write your message..."
                  className="w-full mt-2 p-4 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400 resize-none"
                />
              </div>

             <button
  type="submit"
  disabled={sending}
  className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold py-4 rounded-xl transition"
>
  {sending ? 'Sending...' : 'Send Message'}
  <Send size={18} />
</button>

{status && (
  <p
    className={`text-center text-sm mt-4 ${
      status.includes('successfully')
        ? 'text-green-400'
        : status.includes('Failed')
        ? 'text-red-400'
        : 'text-cyan-400'
    }`}
  >
    {status}
  </p>
)}

            </form>

           
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
