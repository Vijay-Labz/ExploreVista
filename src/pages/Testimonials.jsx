// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './Testimonials.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "pagehead",
      "eyebrow": "",
      "title": "Testimonials",
      "subtitle": "Everything you need to know about ExploreVista."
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
        }
      ],
      "columns": 3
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

export default function Testimonials() {
  return (
    <div className="testimonials">
      <Sections items={content.sections} />
    </div>
  )
}
