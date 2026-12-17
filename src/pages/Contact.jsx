// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './Contact.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "pagehead",
      "eyebrow": "Contact",
      "title": "Let's talk",
      "subtitle": "Questions, ideas or feedback? Send a message and a real person will reply within one business day."
    },
    {
      "type": "contact",
      "eyebrow": "",
      "title": "Send us a message",
      "subtitle": "We read everything and reply within one business day.",
      "details": [
        {
          "icon": "mail",
          "label": "Email",
          "value": "hello@explorevista.com"
        },
        {
          "icon": "phone",
          "label": "Phone",
          "value": "+1 (555) 014-2290"
        },
        {
          "icon": "pin",
          "label": "Visit",
          "value": "214 Market Street, Suite 5, Portland, OR"
        },
        {
          "icon": "clock",
          "label": "Hours",
          "value": "Mon to Fri, 9am to 6pm"
        }
      ],
      "topics": [
        "General enquiry",
        "Bookings and availability",
        "Support",
        "Something else"
      ],
      "submit": "Send message",
      "thanks": "Thank you. Your message is on its way and we will reply within one business day."
    },
    {
      "type": "faq",
      "eyebrow": "FAQ",
      "title": "Questions, answered",
      "subtitle": "",
      "items": [
        {
          "q": "How do we get started?",
          "a": "Send us a message or book a short call. We will reply within one business day."
        },
        {
          "q": "How much does it cost?",
          "a": "It depends on scope. After a short chat you receive a clear written quote."
        },
        {
          "q": "How long does a project take?",
          "a": "Most projects take two to six weeks, and we share a timeline up front."
        },
        {
          "q": "Do you offer support afterwards?",
          "a": "Yes. Every project includes thirty days of support, with ongoing plans available."
        }
      ]
    }
  ]
}
/* @end */

export default function Contact() {
  return (
    <div className="contact">
      <Sections items={content.sections} />
    </div>
  )
}
