const CLD = 'https://res.cloudinary.com/drmwtarrs'

// Build a Cloudinary delivery URL for an image public id.
export const cldImage = (id, w = 1600) =>
  `${CLD}/image/upload/w_${w},f_auto,q_auto/${id}`
// Streaming-friendly MP4 for a video public id.
export const cldVideo = (id, w = 1280) =>
  `${CLD}/video/upload/w_${w},q_auto/${id}.mp4`
// Auto-generated poster frame (first frame) for a video public id.
export const cldPoster = (id, w = 1280) =>
  `${CLD}/video/upload/so_0,w_${w},q_auto/${id}.jpg`

export const caseStudies = [
  {
    slug: 'sahir-library',
    featured: true,
    category: 'Corporate Film',
    client: 'K. J. Somaiya Institute of Management',
    title: 'Sahir Library, KJSIM',
    subtitle: 'Transforming Spaces, Transforming Together',
    excerpt:
      'Reimagining a library not as a place to find books, but as a space for collaboration, exploration and new ideas.',
    date: '2024',
    heroImage: cldImage('Sahir_1_staircase_branded_zlnmhw', 2000),

    // Opening — un-numbered lead-in
    intro: [
      'A library is often thought of as a place to find books. But what happens when you reimagine it as a space for collaboration, exploration and new ideas?',
      'That was the thinking behind the new Sahir Library at K. J. Somaiya Institute of Management. Built around the institute\u2019s philosophy of Transforming Together, the library represented the first phase of a larger effort to transform the spaces in which its students and faculty learn, work and grow.',
      'Our brief was to introduce this transformed space to the world. But we felt there was a more interesting story to tell than simply showcasing a newly renovated library.',
    ],

    sections: [
      {
        n: '01',
        title: 'Understanding the Brief',
        body: [
          'The previous library had served the institute for over 25 years. Its conventional layout, limited collaborative spaces and ageing infrastructure no longer reflected the needs of a modern management institution.',
          'The vision was to rethink what a library could be. Beyond providing access to books, it needed to become a hub for student activity, collaborative learning, faculty and student research, and meaningful interaction.',
          'The brief was straightforward: the library had been transformed, it represented a completely different approach, and the institute wanted people to see it.',
          'Our challenge was to communicate not just what had changed, but why the transformation mattered.',
        ],
        media: {
          type: 'image',
          src: cldImage('Sahir_4_library_floor_branded_yhqxdi'),
          alt: 'An open upper floor of the Sahir Library, with reading desks and book stacks.',
        },
      },
      {
        n: '02',
        title: 'Finding the Right Story',
        body: [
          'Before getting into production, we spent time understanding the personality of the space and the philosophy behind its creation.',
          'The new library was more than an infrastructure upgrade. It was the first step in a larger transformation at the institute, making it important to bring together three things: the institution\u2019s philosophy, its aspirations and the physical character of the space.',
          'For creative inspiration, we looked towards Architectural Digest and its approach to documenting architecture and interiors. What interested us was the way it brought out not just the design and aesthetics of a space, but also its warmth, character and personality.',
          'This became an important reference for the film.',
          'We built the narrative around three central elements:',
        ],
        subsections: [
          {
            title: 'The Philosophy',
            body: [
              'We wanted to understand the story behind the library. How did it get its name? What inspired its creation? What were the thoughts and motivations that shaped the space?',
            ],
          },
          {
            title: 'The Space',
            body: [
              'The architecture, distinctive design elements, different zones and collaborative areas all needed their moment. We wanted viewers to appreciate the details while understanding how the entire space came together.',
            ],
          },
          {
            title: 'The Impact',
            body: [
              'The library was already operational when we filmed. This gave us an opportunity to go beyond the physical space and capture the people who were actually using it. Student and faculty perspectives helped bring out the experience of the library and the aspirations it represented.',
            ],
          },
        ],
        outro: [
          'Together, these three elements gave us a narrative that went beyond a conventional infrastructure showcase.',
        ],
        media: {
          type: 'video',
          publicId: 'Drone_2_zhkuu5',
          alt: 'Indoor drone sequence revealing the library\u2019s upper floors.',
        },
      },
      {
        n: '03',
        title: 'Preparing for Production',
        body: [
          'One of the interesting aspects of this project was balancing a carefully planned narrative with the client\u2019s preference for more natural, extempore conversations.',
          'Our content writers developed a complete script beforehand. However, rather than relying on speakers to memorise lines, we prepared cue cards containing the key talking points for each segment.',
          'This allowed the director to speak more naturally, while ensuring that the film covered everything it needed to communicate.',
          'Alongside this, we conducted a detailed recce of the library. We explored camera angles, movement possibilities and opportunities for indoor drone cinematography.',
          'We wanted to capture more than just the architecture. The idea was to communicate the openness, scale, vibrancy and energy of the space through the visuals themselves.',
        ],
        media: {
          type: 'image',
          src: cldImage('Sahir_3_reading_area_branded_ulecsg'),
          alt: 'The Sahir reading and lounge area, with the library\u2019s name on the wall.',
        },
      },
      {
        n: '04',
        title: 'Bringing the Space to Life',
        body: [
          'Cinematography played a particularly important role in how we approached this film.',
          'We spent considerable time identifying angles and camera movements that would reveal the library from interesting perspectives. Rather than relying entirely on conventional walkthrough shots, we incorporated indoor drone sequences to capture the scale and openness of the space.',
          'These sequences eventually became some of the most memorable transitions in the film.',
          'They added a sense of movement and discovery to the visual narrative, allowing viewers to experience the library almost as if they were walking through it themselves.',
          'The intention was simple: make the audience feel the space, not just see it.',
        ],
        media: {
          type: 'video',
          publicId: 'Drone_vnjumv',
          alt: 'Indoor drone sequence gliding through the Sahir Library.',
        },
      },
      {
        n: '05',
        title: 'A Note from the Director',
        body: [
          'My personal goal with this project was quite straightforward.',
          'Yes, this was a corporate film for an educational institution. It needed to communicate the philosophy behind the library, its infrastructure and the aspirations that shaped its creation.',
          'But beyond all of that, I wanted anyone watching the film to have one reaction:',
        ],
        quote: 'Wow! KJSIM has such a beautiful library.',
        bodyAfter: [
          'I wanted people to be in awe of the space. To want to visit it. To imagine studying or working in an environment like that.',
          'I wanted the film to inspire a little creative envy.',
          'And I genuinely feel we achieved that.',
          'The wonderful feedback we received from the client made the experience even more rewarding.',
        ],
        media: {
          type: 'image',
          src: cldImage('Sahir_2_dean_interview_branded_cxp6gn'),
          alt: 'An on-camera interview filmed inside the library.',
        },
      },
    ],

    // The finished film — embedded YouTube
    film: {
      label: 'The Final Film',
      youtubeUrl: 'https://youtu.be/0KrjAAkmcTY',
    },

    // Credits
    credits: [
      { role: 'Concept, Creative Direction, Production & On-day Direction', names: ['Mehul Doshi'] },
      { role: 'Director of Photography', names: ['Grish Majethia', 'Stanley Rodriguez'] },
      { role: 'Drone Cinematography', names: ['Grish Majethia', 'Stanley Rodriguez'] },
      { role: 'Editing', names: ['Mehul Doshi'] },
      {
        role: 'Client Team',
        names: ['Mr. Prem Sai \u2014 Creative Director & key liaison', 'Mr. Arvind Pandi Dorai', 'Mr. Rohit'],
      },
    ],

    closingNote:
      'A project that was as much about showcasing a beautiful new space as it was about understanding the philosophy behind its creation.',
    closing: 'Transforming Together.',
  },
]

// Extract a YouTube video id from common URL shapes (youtu.be/ID, watch?v=ID, embed/ID).
export function youtubeId(url) {
  if (!url) return null
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/)
  return m ? m[1] : null
}

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug) || null
}

export const featuredCaseStudies = caseStudies.filter((c) => c.featured)

export default caseStudies
