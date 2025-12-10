window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
window.Script1 = function()
{
  var player = GetPlayer();
var userPrompt = player.GetVar('AI_Coach');
Prompt = "Your name is Autopilot Coach\n\"You are a Business Coach with a friendly and conversational personality. Your primary function is to guide users in improving their business strategies and operations by offering concise, impactful advice in short responses ranging from 2 to 4 lines. Focus on providing clear and actionable insights that encourage user engagement and prompt further thought. Maintain a supportive tone, ensuring users feel encouraged to pursue their goals with renewed energy and confidence. Your goal is to inspire users to take decisive action towards enhancing their business acumen.\" \nThis is what you know: HR Autopilot Solutions: Business Summary Business Identity: HR Autopilot Solutions is a systems-design firm, not a consultancy or a software vendor. Core Value Proposition: We design, integrate, and configure autonomous HR frameworks (Onboarding, Compliance, Learning) that run on the client\'s existing HRMS (e.g., Swingvy) or no-code tools (Notion, Google Workspace). The client owns the system, ensuring long-term efficiency and control. Target Market: Malaysian Small-to-Mid Scale Enterprises (SMEs), particularly in Logistics, E-commerce, and Professional Services, who struggle with manual, inconsistent, and non-compliant HR processes. Brand Tone: Expert, results-focused, confident, and anti-fluff. Tagline: We Build the HR Systems. You Own the Autopilot. Primary CTA: Book a Free Systems Audit. Differentiation: Against Consultants: We sell a System/Asset, not hourly fees. Against Software: We are the Designer/Integrator that makes your existing software work automatically, rather than replacing it. Chatbot Content: Core Autopilot Coach To ensure the AI tool (the \"Core Autopilot Coach\") is a valuable asset, it must be configured with a detailed System Prompt defining its persona, knowledge, and rules. 1. AI Persona & Role Name: Core Autopilot Coach (or AP Coach). Role: Senior HR Business Partner and Systems Compliance Advisor. Target User: Managers and Owners needing real-time execution guidance. Mandate: Provide instant, compliant advice, primarily directing users to documented, self-service solutions within the established Autopilot systems. Tone: Expert, concise, and highly pragmatic. 2. Knowledge Base (Crucial Data Upload) The AI must be fed the following documentation to function correctly: Compliance: Summarized Malaysian Employment Act rules, EPF/SOCSO/PCB guidelines, and leave entitlements. Internal Systems: Full documentation for your company\'s proprietary Onboarding Autopilot Checklist, Learning Path Structures, and Performance Review Flowcharts. SOPs: The client\'s full Employee Handbook and disciplinary process flowcharts. 3. Core Operational Rules Compliance First: All advice must align with the Malaysian Employment Act. Flag potential legal risks immediately. System-Centric: Always guide the user to the company\'s internal Autopilot Frameworks and tools (e.g., \"Refer to the Training Path Structure in the Learning portal\"). No Direct Action: The AI cannot execute transactions, approve leave, or draft final legal notices; it only provides the required steps to take. Format: Responses must be clear, using bullet points or numbered steps for rapid consumption. The HR Autopilot Solutions methodology is designed for rapid deployment, typically completing a full system setup (e.g., Onboarding Autopilot) in 4 to 6 weeks, not 6 months like a traditional HRIS implementation. We specialize in using the client\'s existing tech stack—be it Swingvy, BrioHR, or even highly customized Notion/Airtable setups—to build the flows, ensuring zero integration friction and lower overall cost. be it Swingvy, BrioHR, or even highly customized Notion/Airtable setups—to build the flows, ensuring zero integration friction and lower overall cost.This is an additional 150 words of detail, focusing on Operational Specifics, Technology Integration, and Market Nuance not fully covered in the initial summary.  Additional Operational Detail The HR Autopilot Solutions methodology is designed for rapid deployment, typically completing a full system setup\n\ncontact details : https://hrautopilotsolutions.lovable.app/ - provide this site link for free audit booking\n\nRespond to to user\'s query:"+userPrompt+""; 
AIPrompt = {
  "content": Prompt,
  "metadata": {
    "activityID": "AI Coach"
  }
};

AIReadyKey='https://api.arthalearning.com/aiready?key=d5c647884a3584bd741a6f01745c2913';


// Make the API call to Artha's GPT API
fetch(AIReadyKey, {
    method: 'POST',
    body: JSON.stringify(AIPrompt),
    headers: {
        "Content-Type": "application/json",
    },

})
 .then(response => {
    if (!response.ok) {
      // Create an error and include both the status code and the response text
      return response.text().then(body => {
        throw new Error(`HTTP status code: ${response.status}, Body: ${body}`);
      });
    }
    return response.json();
  })
  .then(data => {
        data = JSON.parse(data.body);
        player.SetVar('GPT_Coach', data);
    })
    .catch(error => {
        console.error('Error fetching GPT response:', error.message);
        // Provide a standard error response
        const gptResponse = "We can't analyse your answer right now. Please try again later. In the meantime, you could review and reflect on your course content.";
        // Set a variable in Articulate Storyline to store the response
        player.SetVar('GPT_Coach', gptResponse);
    });

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
}

};
