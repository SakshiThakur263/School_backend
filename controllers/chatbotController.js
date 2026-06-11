// Local Knowledge Base for School Chatbot
const KNOWLEDGE_BASE = [
  {
    category: "admission",
    keywords: ["admission", "admissions", "register", "registration", "apply", "enrol", "enroll", "nursery", "criteria"],
    response: "Admissions for the upcoming Academic Session (2026-2027) are open! Registration forms for Nursery through Class IX can be filled online via our 'Admission Page' or collected from the School Reception desk. Documents required include the candidate's Birth Certificate, Aadhaar Card, passport-size photographs, and the previous school's TC/Report Card (for Class II onwards). Age criteria: Children must be 3+ years old for Nursery as of March 31st."
  },
  {
    category: "academics",
    keywords: ["academic", "academics", "curriculum", "cbse", "syllabus", "classes", "subjects", "education", "board"],
    response: "St. Norbert School follows the Central Board of Secondary Education (CBSE) curriculum. We offer an integrated education plan that emphasizes critical thinking, academic excellence, values, and holistic development from Kindergarten to Senior Secondary level. Subjects include English, Hindi, Mathematics, Sciences, Social Studies, Art, Computer Applications, and Music."
  },
  {
    category: "facilities",
    keywords: ["facility", "facilities", "labs", "library", "smart class", "computer", "playground", "sports", "bus", "transport"],
    response: "Our school boasts top-class facilities including: 1. Advanced Computer and Science Labs. 2. A library with thousands of books. 3. Smart classrooms equipped with interactive displays. 4. Complete Sports Academy & Playgrounds. 5. Art, Music, & Dance studios. 6. Safe school bus/transport facility. Check the 'Facilities' tab on our website for photos and details!"
  },
  {
    category: "contact",
    keywords: ["contact", "phone", "email", "address", "call", "location", "where", "reach", "map"],
    response: "You can reach St. Norbert School Bahraich at: \n📞 Phone: +91 94507 72233\n✉️ Email: info@stnorbertschoolbahraich.in\n📍 Address: Bahraich, Uttar Pradesh, India - 271801. \nYou can also send a direct message through our online 'Contact Page'!"
  },
  {
    category: "timing",
    keywords: ["timing", "timings", "hours", "schedule", "open", "time", "clock", "saturday", "duration"],
    response: "Our general school timings are:\n- Summer Timings: 7:30 AM to 1:30 PM (Mon - Sat)\n- Winter Timings: 8:30 AM to 2:30 PM (Mon - Sat)\nKindergarten classes conclude 1 hour earlier. Office hours for parents/visitors are 9:00 AM to 12:00 PM."
  },
  {
    category: "fees",
    keywords: ["fee", "fees", "payment", "pay", "online fee", "cost", "admission fee"],
    response: "School fees can be deposited online via the 'Online Fees Submission' link on our website or at the school accounts counter. We accept Net Banking, UPI, and Credit/Debit Cards. For detailed fee structures per class grade, please contact the accounts office directly."
  },
  {
    category: "general",
    keywords: ["hello", "hi", "hey", "greetings", "good morning", "good afternoon"],
    response: "Hello! Welcome to St. Norbert School Assistant. How can I help you today? You can ask me about Admissions, Academics, Facilities, School Timings, or Contact details."
  }
];

exports.handleChatMessage = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const cleanMessage = message.toLowerCase().trim();

    // Check matches in knowledge base
    let bestMatch = null;
    let maxMatches = 0;

    for (const entry of KNOWLEDGE_BASE) {
      let matchCount = 0;
      for (const keyword of entry.keywords) {
        if (cleanMessage.includes(keyword)) {
          matchCount++;
        }
      }

      if (matchCount > maxMatches) {
        maxMatches = matchCount;
        bestMatch = entry;
      }
    }

    if (bestMatch && maxMatches > 0) {
      return res.json({
        reply: bestMatch.response,
        category: bestMatch.category
      });
    }

    // Default response if no intent matches
    res.json({
      reply: "I'm sorry, I couldn't find a direct answer to that query. You can ask about Admissions, Academics, Facilities, Timings, or Contact information. Alternatively, you can fill out our Enquiry form or contact the administration directly at +91 94507 72233.",
      category: "unknown"
    });

  } catch (error) {
    res.status(500).json({ error: "Server error in chatbot processing" });
  }
};
