// Full article bodies stay on the server; listing metadata remains in articles.ts.
// The first three bodies are migrated from the existing GMFB site using the title
// matches in New GMFB website blogs.pdf; the remaining three come from that PDF.
export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: { text: string; children?: string[] }[] };

export const articleContent: Record<string, ArticleBlock[]> = {
  "website-costing-jobs": [
    {
      "type": "paragraph",
      "text": "Ready to supercharge your online presence? In this blog, we jump straight into the actionable strategies that turn your website into a lead-generation powerhouse. Expect engaging, no-nonsense advice that shows you how to convert clicks into real customer connections."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "The Role of an Optimised Website"
    },
    {
      "type": "paragraph",
      "text": "A well-maintained website serves as the backbone of your online presence. Consider these key aspects:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "First Impressions Matter: A professionally designed website instils trust from the outset and sets the standard for the customer experience."
        },
        {
          "text": "Search Engine Visibility: Websites that are regularly updated and SEO-focused rank higher in search results, making it easier for your target audience to find you."
        },
        {
          "text": "User Experience: Easy navigation and clear calls-to-action guide visitors towards taking the next step, whether it’s signing up for a newsletter or requesting more information."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Essential Strategies for Website Optimisation"
    },
    {
      "type": "paragraph",
      "text": "For businesses keen on boosting leads and conversions, the following strategies are fundamental:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Regular Content Updates:",
          "children": [
            "Keep your website fresh with updated content that speaks directly to your audience’s needs.",
            "Frequent updates indicate that your business is active and relevant."
          ]
        },
        {
          "text": "Effective Search Engine Optimisation (SEO):",
          "children": [
            "Use local keywords such as “New Zealand marketing agency” and “digital marketing New Zealand” throughout your website.",
            "Pay close attention to on-page elements like meta descriptions, header tags, and image alt text."
          ]
        },
        {
          "text": "Speed and Mobile Compatibility:",
          "children": [
            "Ensure your website loads quickly to keep visitors engaged.",
            "A responsive design is crucial as more users access sites via mobile devices."
          ]
        },
        {
          "text": "Clear Calls-to-Action (CTAs):",
          "children": [
            "Place prominent CTAs that guide visitors towards making enquiries or signing up for updates.",
            "Use concise and inviting language to encourage immediate action."
          ]
        },
        {
          "text": "Integrated Marketing Efforts:",
          "children": [
            "Link your website to your social media profiles, email campaigns, and paid advertising such as Google Ads.",
            "A cohesive approach amplifies your online presence and drives targeted traffic."
          ]
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Benefits of an Optimised Website"
    },
    {
      "type": "paragraph",
      "text": "An optimised website offers numerous advantages that directly impact your bottom line:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Improved Conversion Rates: Well-placed CTAs and user-friendly design lead to more enquiries and sign-ups."
        },
        {
          "text": "Stronger Customer Engagement: Interactive content and up-to-date information invite visitors to explore and engage with your business."
        },
        {
          "text": "Measurable Growth: By monitoring website analytics, you can continuously refine your strategies and achieve steady growth."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Conclusion"
    },
    {
      "type": "paragraph",
      "text": "Investing time and resources into optimising your website is a proven strategy for increasing leads and driving conversions. For New Zealand businesses, a focus on regular updates, SEO best practices, and superior user experience can turn your website into a dynamic marketing tool."
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Regular Updates: Keep your website active and relevant."
        },
        {
          "text": "SEO Focus: Use local and targeted keywords to improve search rankings."
        },
        {
          "text": "User-Centric Design: Ensure every visitor enjoys a seamless browsing experience."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "At GMFB, we are dedicated to helping businesses succeed online through effective digital marketing, SEO, Google Ads, Google My Business, website creation, and AI services. A well-optimised website is not just an asset. It’s the cornerstone of your digital growth strategy."
    }
  ],
  "google-ads-wasted-clicks": [
    {
      "type": "paragraph",
      "text": "If you’re looking for an effective way to boost your business, Google Ads might be the solution you’ve been looking for. By allowing you to purchase positions on Google search, google ads will enable you to become competitive quickly. If your website is highly converting, you can get more jobs online quickly. Plus, advertising is a reliable way to scale your lead generation, as you can double your leads with one click of a button."
    },
    {
      "type": "paragraph",
      "text": "In this blog, we’ll explain what Google Ads is and how you can use it to get more customers and grow your business. Let’s dive in!"
    },
    {
      "type": "heading",
      "level": 2,
      "text": "What is Google Ads?"
    },
    {
      "type": "paragraph",
      "text": "Google Ads is an online advertising platform that allows you to create ads that appear in Google search results and on websites across the internet. It works on a pay-per-click (PPC) model, meaning you only pay when someone clicks on your ad."
    },
    {
      "type": "paragraph",
      "text": "When someone in New Zealand searches for something like “plumbing services Wellington” or “best hair salon Auckland,” your ad can show up at the top of the search results – and if the person clicks on your ad, you’ll only pay for that click."
    },
    {
      "type": "paragraph",
      "text": "Google Ads allows you to target your audience based on their location, interests, and what they’re actively searching for, making it a powerful tool for Kiwi businesses."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Why Google Ads Is a Must for Your Business"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. Instant Visibility"
    },
    {
      "type": "paragraph",
      "text": "One of the best advantages of Google Ads is that it can get you seen immediately. Unlike SEO, which takes time to show results, Google Ads allows you to appear at the top of search results when your campaign is live. This is especially useful if you’re running a time-sensitive promotion or want to increase visibility quickly."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Target Local Customers"
    },
    {
      "type": "paragraph",
      "text": "With Google Ads, you can target people in specific locations. For example, if you run a plumbing business in Auckland, you can set your ads to show up only for people searching for plumbing services within Auckland. This helps you reach local customers more likely to need your services."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Measure Your Success"
    },
    {
      "type": "paragraph",
      "text": "Google Ads gives you detailed reports on how your ads are performing. You can see how many people have clicked on your ad, how much you’ve spent, and even what actions people take once they visit your website. This makes it easier to see what’s working and where to improve."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "How To Get Ready Before Starting Google Ads?"
    },
    {
      "type": "paragraph",
      "text": "You’ll need everything to ensure you are not wasting your advertising spend."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. Make Sure Your Website Is Ready"
    },
    {
      "type": "paragraph",
      "text": "Your Google Ads campaign may drive traffic to your site, but the real goal is to turn those visitors into paying customers. This is where conversion optimisation comes in. Before spending money on Google Ads, ensure your website is set up to convert visitors into leads or sales."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Speed and User Experience Matter"
    },
    {
      "type": "paragraph",
      "text": "One of the biggest reasons businesses waste money on Google Ads is because their website is slow, clunky, or difficult to navigate. When someone clicks on your ad, they expect a smooth user experience. If your website doesn’t meet that expectation, they’re more likely to click away in frustration, which means you’re paying for traffic that doesn’t convert."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Set Up Google Analytics and Tracking"
    },
    {
      "type": "paragraph",
      "text": "Before running any Google Ads campaigns, you must ensure that you have the right tracking tools. This will help you measure the effectiveness of your ads, avoid wasting your advertising budget, and optimise your campaigns for better results."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Conclusion"
    },
    {
      "type": "paragraph",
      "text": "Starting with a Google Ads agency can be a game-changer for your New Zealand business, but it’s crucial that your website is ready to handle the increased traffic and conversions. By ensuring your website is optimised for speed, mobile responsiveness, conversions, and tracking, you set yourself up for success."
    },
    {
      "type": "paragraph",
      "text": "Remember, Google Ads is an investment, and without the right foundation, it’s easy to waste money. If you’re not sure whether your website is ready, GMFB Ltd is here to help. Our team can assist you in optimising your website and setting up your Google Ads campaigns to maximise your ROI."
    }
  ],
  "local-search": [
    {
      "type": "paragraph",
      "text": "If you’re a Kiwi business owner looking to attract more local customers, you’ve probably heard of Google My Business (GMB). But do you really understand how powerful this free tool can be for your business?"
    },
    {
      "type": "paragraph",
      "text": "In today’s digital world, people constantly search online for services and products near them. Whether they’re looking for a “ plumber in Auckland ” or “ best cafe in Wellington,” your goal is to be the business that pops up first on Google. That’s where Google My Business (GMB) comes in."
    },
    {
      "type": "paragraph",
      "text": "Let’s dive into how setting up and optimising your GMB listing can help your business get found by more customers and improve your Local SEO."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "What is Google My Business?"
    },
    {
      "type": "paragraph",
      "text": "Google My Business (GMB) is a free tool that lets you manage your business’s online presence across Google, including in Google Search and Google Maps. With GMB, you can control how your business appears when people search for your products or services in your area."
    },
    {
      "type": "paragraph",
      "text": "A well-optimised GMB profile can make a huge difference in attracting local customers, as it increases your chances of appearing in the Local Pack (the map and business listings that appear at the top of search results)."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Why Google My Business Matters for Your Local Business?"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. It’s the First Thing People See"
    },
    {
      "type": "paragraph",
      "text": "When someone searches for a local business, GMB is often the first result they’ll see. If you want your Kiwi business to stand out in the competitive local market, optimising your GMB profile is a must."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Increase Visibility on Google Search & Maps"
    },
    {
      "type": "paragraph",
      "text": "People are likelier to click on your business when it appears in Google’s local search results. Your GMB profile can even help you appear in Google Maps, guiding potential customers directly to your door. Whether they’re searching on a mobile phone or desktop, your business will be easy to find."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Build Trust with Reviews"
    },
    {
      "type": "paragraph",
      "text": "Having good reviews on your GMB profile builds trust with local customers. New Zealanders, just like everyone else, rely on online reviews before making decisions. When you get positive reviews, your profile looks more credible, making it easier to convert potential customers."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "How to Set Up and Optimise Your Google My Business Profile?"
    },
    {
      "type": "paragraph",
      "text": "Now that you know how vital GMB is, let’s walk through how to set it up and make the most of it for your business."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. Set Up Your Google My Business Listing"
    },
    {
      "type": "paragraph",
      "text": "If you haven’t already, go to Google My Business and create a free account. Follow these steps to set up your profile:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Claim Your Business: Search for your business on Google to see if it already has a GMB profile. If it does, claim it. If not, create a new one."
        },
        {
          "text": "Fill Out Your Profile Completely: Add all your business details, including:",
          "children": [
            "Business name",
            "Address (make sure it’s accurate!)",
            "Phone number",
            "Website link",
            "Hours of operation",
            "Categories (e.g. café, plumber, retail store)",
            "Photos (show off your products, services, and store)"
          ]
        }
      ]
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Add Photos"
    },
    {
      "type": "paragraph",
      "text": "Photos are one of the most engaging aspects of a GMB profile. Businesses with photos receive 42% more requests for directions and 35% more click-throughs to their websites. Make sure you upload high-quality images that represent your business, including:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Logo"
        },
        {
          "text": "Exterior and interior shots"
        },
        {
          "text": "Team photos (if applicable)"
        },
        {
          "text": "Products or services"
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "The more appealing your photos, the more likely customers will want to visit."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Keep Your Information Updated"
    },
    {
      "type": "paragraph",
      "text": "Ensure your business hours, address, and contact details are always up-to-date, especially around the holiday season or if your hours change. Google often checks for consistency across different online platforms, so keeping your GMB profile accurate will improve your local rankings."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "4. Encourage Customer Reviews"
    },
    {
      "type": "paragraph",
      "text": "Customer reviews are a big deal on GMB! Ask your satisfied customers to leave reviews on your profile. The more positive reviews you have, the better your chances of appearing in the Local Pack. Plus, positive reviews build trust and credibility with new customers."
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Respond to Reviews: Show your customers you care by responding to their reviews. Whether they leave a glowing review or have constructive feedback, always engage with them professionally and respectfully."
        }
      ]
    },
    {
      "type": "heading",
      "level": 3,
      "text": "5. Post Regular Updates"
    },
    {
      "type": "paragraph",
      "text": "You can post updates directly on your GMB profile to inform customers about new products, services, promotions, or special events. These posts can also appear directly in Google search results, so keep your audience engaged with fresh content."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "6. Use Google My Business Insights"
    },
    {
      "type": "paragraph",
      "text": "Google My Business also provides analytics that shows how customers interact with your profile. You can track:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "How people found your business (via search or maps)"
        },
        {
          "text": "What actions did they took (calling, visiting your website, asking for directions)"
        },
        {
          "text": "The location and time of day customers are searching for your business"
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "You can better understand your audience and refine your marketing efforts using these insights."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Conclusion"
    },
    {
      "type": "paragraph",
      "text": "Google My Business is a powerful, free tool that can help you boost your local SEO, increase your visibility in local search results, and build trust with potential customers. Whether you’re a small café in Dunedin or a trades business in Hamilton, optimising your GMB listing is a must for attracting more local customers."
    },
    {
      "type": "paragraph",
      "text": "If you’re unsure how to set up or optimise your GMB profile, GMFB Ltd is here to help. We specialise in helping Kiwi businesses get found online and drive more local traffic."
    }
  ],
  "quotes-going-cold": [
    {
      "type": "paragraph",
      "text": "For many Kiwi tradies and construction businesses, generating enquiries isn't necessarily the problem. It's what happens between sending a quote and securing the job that makes the difference."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Why Good Quotes Go Cold"
    },
    {
      "type": "paragraph",
      "text": "Customers often approach multiple businesses before making a decision. Even if your pricing is competitive and your workmanship is excellent, a lack of communication can cost you the opportunity."
    },
    {
      "type": "paragraph",
      "text": "Common reasons quotes go cold include:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Lack of Follow-Up: Customers become distracted or forget to respond."
        },
        {
          "text": "Unclear Quotes: Customers don't fully understand what's included in the price."
        },
        {
          "text": "Slow Communication: Competitors respond faster and secure the opportunity."
        },
        {
          "text": "Lack of Trust: Customers haven't seen enough evidence of your experience or workmanship."
        },
        {
          "text": "Unclear Next Steps: Customers don't know how to proceed with the quote."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "5 Ways to Turn More Quotes Into Confirmed Jobs"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. Respond While the Customer Is Interested"
    },
    {
      "type": "paragraph",
      "text": "The sooner you respond to an enquiry, the sooner you can establish a relationship with the customer."
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Acknowledge new enquiries promptly."
        },
        {
          "text": "Set clear expectations for when a quote will be provided."
        },
        {
          "text": "Keep customers updated throughout the quoting process."
        }
      ]
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Make Your Quotes Easy to Understand"
    },
    {
      "type": "paragraph",
      "text": "A professional quote should communicate more than a price. It should help customers understand exactly what they're paying for."
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Clearly outline the scope of work."
        },
        {
          "text": "Explain inclusions and exclusions."
        },
        {
          "text": "Provide estimated project timeframes."
        },
        {
          "text": "Make the acceptance process straightforward."
        }
      ]
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Create a Follow-Up System"
    },
    {
      "type": "paragraph",
      "text": "Following up doesn't need to feel pushy. A friendly message can reopen a conversation and give customers an opportunity to ask questions."
    },
    {
      "type": "paragraph",
      "text": "A simple follow-up schedule could include:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Day 1: Send the quote and explain the next steps."
        },
        {
          "text": "Day 3: Confirm the customer has received the quote."
        },
        {
          "text": "Day 7: Ask whether they have any questions."
        },
        {
          "text": "Day 14: Check whether they're still considering the project."
        },
        {
          "text": "Day 30: Reconnect if the opportunity remains relevant."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Adjust the timing depending on the size and complexity of the project."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "4. Build Trust Before Asking for a Decision"
    },
    {
      "type": "paragraph",
      "text": "Customers want confidence in the business they're hiring, particularly when investing in larger construction or renovation projects."
    },
    {
      "type": "paragraph",
      "text": "Strengthen your credibility through:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Professional project photography."
        },
        {
          "text": "Customer testimonials and Google reviews."
        },
        {
          "text": "Detailed project case studies."
        },
        {
          "text": "A professional and informative website."
        },
        {
          "text": "Relevant qualifications and industry experience."
        }
      ]
    },
    {
      "type": "heading",
      "level": 3,
      "text": "5. Keep Track of Every Opportunity"
    },
    {
      "type": "paragraph",
      "text": "Relying on memory, text messages and scattered emails makes it easy for potential jobs to slip through the cracks."
    },
    {
      "type": "paragraph",
      "text": "A Customer Relationship Management (CRM) system can help you:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Track incoming enquiries."
        },
        {
          "text": "Monitor outstanding quotes."
        },
        {
          "text": "Schedule follow-up reminders."
        },
        {
          "text": "Identify lost opportunities."
        },
        {
          "text": "Measure your quote conversion rate."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "The Benefits of a Strong Sales Follow-Up System"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Higher Conversion Rates: Turn more existing enquiries into confirmed projects."
        },
        {
          "text": "Reduced Marketing Waste: Make better use of the leads you're already paying for."
        },
        {
          "text": "Stronger Customer Relationships: Build confidence through consistent communication."
        },
        {
          "text": "More Predictable Workflows: Gain better visibility over upcoming projects."
        },
        {
          "text": "Improved Business Growth: Generate more revenue from existing opportunities."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Conclusion"
    },
    {
      "type": "paragraph",
      "text": "Winning more work doesn't always require generating more leads. Sometimes, the biggest opportunity is improving how you manage the enquiries you already receive."
    },
    {
      "type": "paragraph",
      "text": "A clear quoting process, consistent communication and a reliable follow-up system can help your business secure more projects without constantly increasing your marketing budget."
    },
    {
      "type": "paragraph",
      "text": "At GMFB, we help New Zealand businesses strengthen their online presence, generate quality enquiries and build better systems that support long-term business growth."
    },
    {
      "type": "paragraph",
      "text": "Don't let good opportunities go cold. Make every enquiry count."
    }
  ],
  "what-tender-evaluators-look-for": [
    {
      "type": "paragraph",
      "text": "For New Zealand construction companies and contractors, tendering provides an opportunity to secure larger projects, establish long-term relationships and create a more consistent pipeline of work."
    },
    {
      "type": "paragraph",
      "text": "However, submitting the lowest price doesn't necessarily mean submitting the strongest tender."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Understanding How Tenders Are Evaluated"
    },
    {
      "type": "paragraph",
      "text": "Tender evaluators are generally looking for a contractor who can deliver the required project while providing value and managing risk effectively."
    },
    {
      "type": "paragraph",
      "text": "Depending on the tender requirements, common evaluation criteria include:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Relevant Experience: Evidence of successfully completing similar projects."
        },
        {
          "text": "Technical Capability: The skills, resources and expertise required to deliver the work."
        },
        {
          "text": "Project Methodology: A clear understanding of how the project will be completed."
        },
        {
          "text": "Health and Safety: Appropriate systems for managing workplace risks."
        },
        {
          "text": "Financial and Commercial Value: Competitive pricing supported by a realistic delivery approach."
        },
        {
          "text": "Capacity and Reliability: The ability to complete the project within the required timeframe."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Understanding the published evaluation criteria and their weightings allows you to prepare a submission that directly addresses the client's priorities."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "5 Ways to Strengthen Your Tender Submission"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. Demonstrate Relevant Project Experience"
    },
    {
      "type": "paragraph",
      "text": "Evaluators want evidence that your business can deliver the work being tendered."
    },
    {
      "type": "paragraph",
      "text": "Rather than providing a general list of completed projects, select examples that demonstrate similar requirements, scale or complexity."
    },
    {
      "type": "paragraph",
      "text": "Include:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Project descriptions and scope of work."
        },
        {
          "text": "Relevant project values and timeframes, where appropriate."
        },
        {
          "text": "Challenges encountered and how they were managed."
        },
        {
          "text": "Project photography."
        },
        {
          "text": "Client references and testimonials."
        }
      ]
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Develop a Clear Project Methodology"
    },
    {
      "type": "paragraph",
      "text": "A strong methodology demonstrates that your business understands the project beyond its basic requirements."
    },
    {
      "type": "paragraph",
      "text": "Your methodology should explain:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "How the project will be planned and delivered."
        },
        {
          "text": "How subcontractors and suppliers will be coordinated."
        },
        {
          "text": "How potential risks will be identified and managed."
        },
        {
          "text": "How quality will be maintained throughout construction."
        },
        {
          "text": "How communication with the client will be managed."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Avoid generic responses that could apply to any project. Tailor your methodology to the specific tender requirements."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Present a Professional Capability Statement"
    },
    {
      "type": "paragraph",
      "text": "A capability statement helps communicate your company's experience, expertise and ability to deliver projects professionally."
    },
    {
      "type": "paragraph",
      "text": "An effective capability statement may include:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Company background and core services."
        },
        {
          "text": "Key personnel and organisational structure."
        },
        {
          "text": "Relevant qualifications and accreditations."
        },
        {
          "text": "Previous projects and industry experience."
        },
        {
          "text": "Health and safety commitments."
        },
        {
          "text": "Quality management processes."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "A well-presented capability statement can support your submission by making important company information easier to understand."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "4. Show How You Manage Risk"
    },
    {
      "type": "paragraph",
      "text": "Clients want confidence that potential issues have been considered before construction begins."
    },
    {
      "type": "paragraph",
      "text": "Demonstrate how your business manages:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Health and safety risks."
        },
        {
          "text": "Programme delays."
        },
        {
          "text": "Material and supply chain disruptions."
        },
        {
          "text": "Quality control."
        },
        {
          "text": "Environmental considerations."
        },
        {
          "text": "Communication with stakeholders."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "A project-specific risk register and realistic construction programme can help demonstrate your preparedness."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "5. Focus on Value, Not Just Price"
    },
    {
      "type": "paragraph",
      "text": "Competitive pricing is important, but value extends beyond the initial tender figure."
    },
    {
      "type": "paragraph",
      "text": "Where relevant to the evaluation criteria, highlight how your business delivers value through:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Efficient construction methods."
        },
        {
          "text": "Experienced project management."
        },
        {
          "text": "Reliable subcontractor relationships."
        },
        {
          "text": "Quality workmanship."
        },
        {
          "text": "Reduced project disruptions."
        },
        {
          "text": "Effective communication and reporting."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Make it easy for evaluators to understand what they're receiving for their investment."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Common Tendering Mistakes to Avoid"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Submitting generic or recycled responses."
        },
        {
          "text": "Failing to address mandatory requirements."
        },
        {
          "text": "Providing claims without supporting evidence."
        },
        {
          "text": "Including irrelevant project examples."
        },
        {
          "text": "Overlooking formatting and submission instructions."
        },
        {
          "text": "Leaving the submission until the last minute."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "A professional-looking submission cannot compensate for missing mandatory information or poorly addressed evaluation criteria."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "The Benefits of a Strong Tendering Strategy"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Greater Credibility: Present your business as an organised and capable contractor."
        },
        {
          "text": "Stronger Submissions: Clearly communicate your ability to meet project requirements."
        },
        {
          "text": "Better Opportunities: Position your company for suitable commercial and construction projects."
        },
        {
          "text": "Improved Consistency: Develop reusable systems and supporting documents for future tenders."
        },
        {
          "text": "Long-Term Growth: Build relationships and pursue opportunities that align with your business goals."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Conclusion"
    },
    {
      "type": "paragraph",
      "text": "Successful tendering is about understanding what the client needs and demonstrating why your business is capable of delivering it."
    },
    {
      "type": "paragraph",
      "text": "A strong submission combines relevant experience, clear methodologies, supporting evidence and professional presentation."
    },
    {
      "type": "paragraph",
      "text": "At GMFB, we help New Zealand construction companies strengthen their tender submissions through professional capability statements, tender support and business positioning."
    },
    {
      "type": "paragraph",
      "text": "Give evaluators a clear reason to choose your business."
    }
  ],
  "busy-and-profitable": [
    {
      "type": "paragraph",
      "text": "For many New Zealand tradies and construction business owners, being busy feels like a sign that the business is doing well. But working longer hours, taking on more projects and managing a growing team doesn't automatically translate into greater profitability."
    },
    {
      "type": "paragraph",
      "text": "The goal isn't simply to win more work. It's to win the right work."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Understanding the Difference Between Revenue and Profit"
    },
    {
      "type": "paragraph",
      "text": "Revenue is the money your business brings in. Profit is what remains after your expenses have been accounted for."
    },
    {
      "type": "paragraph",
      "text": "A business can generate significant revenue while struggling to cover its operating costs."
    },
    {
      "type": "paragraph",
      "text": "Common expenses that reduce profitability include:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Labour and subcontractor costs."
        },
        {
          "text": "Materials and equipment."
        },
        {
          "text": "Vehicles, fuel and maintenance."
        },
        {
          "text": "Insurance and business overheads."
        },
        {
          "text": "Rework and unexpected project expenses."
        },
        {
          "text": "Uncharged variations and additional labour."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Understanding these costs is essential to determining whether your projects are genuinely profitable."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "5 Ways to Build a More Profitable Business"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. Understand the True Cost of Every Job"
    },
    {
      "type": "paragraph",
      "text": "Pricing a project based solely on labour and materials can leave important expenses unaccounted for."
    },
    {
      "type": "paragraph",
      "text": "When preparing quotes, consider:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Administration and project management time."
        },
        {
          "text": "Travel and transportation."
        },
        {
          "text": "Equipment and machinery costs."
        },
        {
          "text": "Business overheads."
        },
        {
          "text": "Potential delays and project risks."
        },
        {
          "text": "Your target profit margin."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Review estimated costs against actual expenses once each project is completed. This helps identify where money is being lost and where future pricing needs improvement."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Identify Your Most Profitable Services"
    },
    {
      "type": "paragraph",
      "text": "Not every service generates the same financial return."
    },
    {
      "type": "paragraph",
      "text": "Some projects may bring in significant revenue but require extensive labour, coordination and resources. Others may be smaller but deliver stronger margins."
    },
    {
      "type": "paragraph",
      "text": "Review your services based on:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Average project value."
        },
        {
          "text": "Gross profit margin."
        },
        {
          "text": "Labour requirements."
        },
        {
          "text": "Project duration."
        },
        {
          "text": "Demand within your service areas."
        },
        {
          "text": "Opportunities for repeat business."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Use this information to identify which services deserve more of your time and marketing investment."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Attract the Right Customers"
    },
    {
      "type": "paragraph",
      "text": "More enquiries aren't necessarily better if they come from customers who don't suit your business."
    },
    {
      "type": "paragraph",
      "text": "Your marketing should attract customers who value your expertise, understand your services and have projects that align with your capabilities."
    },
    {
      "type": "paragraph",
      "text": "Achieve this through:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Dedicated website pages for your priority services."
        },
        {
          "text": "Google Ads targeting relevant customer searches."
        },
        {
          "text": "Local SEO focused on your preferred service areas."
        },
        {
          "text": "Project case studies showcasing your ideal work."
        },
        {
          "text": "Clear communication about the types of projects you undertake."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Targeted marketing can help reduce time spent quoting unsuitable jobs and improve the quality of your opportunities."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "4. Stop Competing Solely on Price"
    },
    {
      "type": "paragraph",
      "text": "Constantly lowering your prices to win work can create an unsustainable business model."
    },
    {
      "type": "paragraph",
      "text": "Instead, communicate the value your company provides through:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Quality workmanship."
        },
        {
          "text": "Relevant industry experience."
        },
        {
          "text": "Professional project management."
        },
        {
          "text": "Reliable communication."
        },
        {
          "text": "Customer testimonials."
        },
        {
          "text": "Evidence of successful projects."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "When customers understand the value behind your pricing, they're better positioned to make decisions based on more than cost alone."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "5. Measure What Actually Matters"
    },
    {
      "type": "paragraph",
      "text": "A growing business needs more than a full calendar to understand its performance."
    },
    {
      "type": "paragraph",
      "text": "Track key business metrics such as:"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Monthly revenue."
        },
        {
          "text": "Gross and net profit margins."
        },
        {
          "text": "Average project value."
        },
        {
          "text": "Quote conversion rates."
        },
        {
          "text": "Customer acquisition costs."
        },
        {
          "text": "Actual project costs compared with estimates."
        },
        {
          "text": "Marketing return on investment."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Reviewing these figures regularly helps you make informed decisions about pricing, marketing, staffing and future growth."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "The Benefits of Focusing on Profitable Growth"
    },
    {
      "type": "list",
      "items": [
        {
          "text": "Healthier Profit Margins: Generate stronger financial returns from the work you complete."
        },
        {
          "text": "Better Cash Flow Management: Gain greater visibility over income and expenses."
        },
        {
          "text": "Higher Quality Enquiries: Attract customers who align with your business."
        },
        {
          "text": "Reduced Operational Pressure: Avoid taking on unsuitable work simply to stay busy."
        },
        {
          "text": "Sustainable Business Growth: Build a business that can grow without relying entirely on longer working hours."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Conclusion"
    },
    {
      "type": "paragraph",
      "text": "Being busy is not the same as building a successful business. Sustainable growth comes from understanding your numbers, pricing your services correctly and attracting the right opportunities."
    },
    {
      "type": "paragraph",
      "text": "By focusing on profitable projects rather than simply increasing the volume of work, you can build a stronger and more sustainable business. At GMFB, we help New Zealand businesses develop targeted marketing strategies that focus on quality enquiries, stronger business positioning and meaningful growth."
    },
    {
      "type": "paragraph",
      "text": "Don't just build a busier business. Build a better one."
    }
  ]
};
