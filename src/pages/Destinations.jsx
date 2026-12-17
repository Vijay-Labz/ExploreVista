// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './Destinations.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "pagehead",
      "eyebrow": "What we do",
      "title": "Built to do the work well",
      "subtitle": "A closer look at what you get and how it fits into your day."
    },
    {
      "type": "features",
      "eyebrow": "Why ExploreVista",
      "title": "Travel that feels effortless",
      "subtitle": "",
      "items": [
        {
          "icon": "globe",
          "title": "Places worth the journey",
          "text": "Explore hand-picked destinations with practical local guidance."
        },
        {
          "icon": "calendar",
          "title": "Trips planned around you",
          "text": "Choose dates, pace and experiences that fit your travel style."
        },
        {
          "icon": "shield",
          "title": "Travel with confidence",
          "text": "Clear inclusions, responsive support and useful pre-trip information."
        },
        {
          "icon": "camera",
          "title": "Experiences beyond the usual",
          "text": "Meet local hosts and discover memorable places beyond the guidebook."
        }
      ],
      "columns": 3
    },
    {
      "type": "steps",
      "eyebrow": "How it works",
      "title": "Up and running in three steps",
      "subtitle": "",
      "items": [
        {
          "title": "Tell us what you need",
          "text": "A short call or message is enough to get started."
        },
        {
          "title": "We plan and quote",
          "text": "You get a clear scope, timeline and price in writing."
        },
        {
          "title": "We deliver",
          "text": "Work is done on schedule, with updates along the way."
        }
      ]
    },
    {
      "type": "testimonials",
      "eyebrow": "Loved by customers",
      "title": "What people say",
      "subtitle": "",
      "items": [
        {
          "quote": "Professional, friendly and finished ahead of schedule.",
          "name": "Jordan Blake",
          "role": "Client"
        },
        {
          "quote": "They listened carefully and the result was exactly what we needed.",
          "name": "Aisha Khan",
          "role": "Client"
        },
        {
          "quote": "I would recommend ExploreVista to anyone without hesitation.",
          "name": "Tom Hughes",
          "role": "Client"
        }
      ]
    },
    {
      "type": "cta",
      "title": "Let's make something with ExploreVista",
      "text": "Join today. It takes a minute to get started.",
      "primary": {
        "label": "Get started",
        "to": "/contact"
      },
      "secondary": {
        "label": "Learn more",
        "to": "/"
      }
    }
  ]
}
/* @end */

export default function Destinations() {
  return (
    <div className="destinations">
      <Sections items={content.sections} />
    </div>
  )
}
