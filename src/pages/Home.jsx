// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './Home.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "hero",
      "eyebrow": "Every mile, a memory",
      "title": "Find your next unforgettable journey",
      "subtitle": "Thoughtfully planned trips, local expertise and clear itineraries from ExploreVista.",
      "primary": {
        "label": "Get in touch",
        "to": "/contact"
      },
      "secondary": {
        "label": "Learn more",
        "to": "/"
      },
      "note": "",
      "variant": "split",
      "highlights": [
        "Places worth the journey",
        "Trips planned around you",
        "Travel with confidence",
        "Experiences beyond the usual"
      ],
      "stats": [
        {
          "value": "10+",
          "label": "Years of experience"
        },
        {
          "value": "500+",
          "label": "Projects delivered"
        },
        {
          "value": "96%",
          "label": "Clients who return"
        }
      ]
    },
    {
      "type": "cards",
      "eyebrow": "Explore",
      "title": "Featured journeys",
      "subtitle": "",
      "variant": "plain",
      "columns": 3,
      "items": [
        {
          "icon": "globe",
          "title": "Coastal escapes",
          "text": "Slow days by the sea, local food and time to explore.",
          "tag": "Beach",
          "meta": "3 to 5 days"
        },
        {
          "icon": "leaf",
          "title": "Mountain trails",
          "text": "Guided routes, scenic stays and fresh-air adventures.",
          "tag": "Adventure",
          "meta": "4 to 6 days"
        },
        {
          "icon": "camera",
          "title": "Culture and heritage",
          "text": "Local guides, historic places and memorable neighbourhoods.",
          "tag": "Culture",
          "meta": "2 to 4 days"
        },
        {
          "icon": "heart",
          "title": "Family discoveries",
          "text": "Flexible itineraries with experiences for every age.",
          "tag": "Family",
          "meta": "5 to 7 days"
        }
      ]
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
        "label": "Get in touch",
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

export default function Home() {
  return (
    <div className="home">
      <Sections items={content.sections} />
    </div>
  )
}
