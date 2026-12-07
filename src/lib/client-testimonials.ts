/**
 * Named client testimonials already published on the homepage
 * (HomeClientRatingSection.tsx), for reuse on service pages.
 *
 * Copied verbatim — quote, name and role. Do not edit the wording here: if a
 * quote changes, it changes on the homepage first. The role is written as a
 * single line for a caption ("QA Lead, Canva").
 */
export interface ClientTestimonial {
    quote: string;
    name: string;
    role: string;
}

export const testimonials = {
    canva: {
        quote: "I highly recommend Testriq for their outstanding QA testing services provided to Canva over the past few years.",
        name: "Loren De Camas",
        role: "QA Lead, Canva",
    },
    ragnar: {
        quote: "Testriq is thorough and proficient in testing across our diverse user base. They are flexible and reliably meet deadlines.",
        name: "Jake Browning",
        role: "Director of Product and Technology, Ragnar",
    },
    digiboxx: {
        quote: "Testriq provides comprehensive testing resources and responsive support. They've played a crucial role in our business success.",
        name: "Ranjan Upadhyay",
        role: "Vice President – Operations, Digiboxx",
    },
    kanishka: {
        quote: "TESTRIQ provided clear, actionable insights that improved both performance and user experience. Their professionalism is truly appreciated.",
        name: "Vinay Vikram Singh",
        role: "Director, Kanishka Software",
    },
} satisfies Record<string, ClientTestimonial>;
