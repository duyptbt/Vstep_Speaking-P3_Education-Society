import { Topic, FrameworkStep, AnswerSet } from './types';

export interface TopicSet {
  id: string;
  name: string;
  description: string;
  topics: Topic[];
  answers_b1: Record<number, AnswerSet>;
  answers_b2: Record<number, AnswerSet>;
  answers_c1: Record<number, AnswerSet>;
}

// ==========================================
// SET 1: TECHNOLOGY & WORK (Công nghệ & Đời sống)
// ==========================================

export const TOPICS_SET1: Topic[] = [
  {
    id: 0,
    label: "Working from home",
    mindmap_centre: "REMOTE WORK",
    statement: "Topic: Working from home has more advantages than disadvantages.",
    mindmap: ["Flexible schedule", "Saving commuting time", "Better work-life balance"],
    followup: [
      "How popular is remote work in Vietnam now?",
      "What kinds of jobs are most suitable for working from home?",
      "Do you think remote work will become the new normal?"
    ]
  },
  {
    id: 1,
    label: "Artificial intelligence",
    mindmap_centre: "AI IN WORKPLACE",
    statement: "Topic: Artificial intelligence will change the way we work in the future.",
    mindmap: ["Automating repetitive tasks", "Creating new job types", "Requiring new skills"],
    followup: [
      "Which jobs do you think are most at risk from AI?",
      "What skills should people develop to stay relevant in an AI-driven world?",
      "Do you think AI is more of a threat or an opportunity?"
    ]
  },
  {
    id: 2,
    label: "Social media",
    mindmap_centre: "SOCIAL MEDIA",
    statement: "Topic: Social media does more harm than good to society.",
    mindmap: ["Spreading misinformation", "Increasing mental health problems", "Reducing privacy"],
    followup: [
      "How much time do people in Vietnam typically spend on social media?",
      "What do you think are the biggest risks of social media for young people?",
      "Should governments regulate social media more strictly?"
    ]
  },
  {
    id: 3,
    label: "Job satisfaction",
    mindmap_centre: "JOB SATISFACTION",
    statement: "Topic: Job satisfaction is more important than a high salary.",
    mindmap: ["Mental wellbeing", "Long-term motivation", "Better performance"],
    followup: [
      "What factors make people feel satisfied at work?",
      "Do most people in Vietnam prioritise salary or job satisfaction when choosing a career?",
      "What can employers do to improve job satisfaction?"
    ]
  },
  {
    id: 4,
    label: "Entrepreneurship",
    mindmap_centre: "ENTREPRENEURSHIP",
    statement: "Topic: Young people should be encouraged to start their own businesses.",
    mindmap: ["Economic growth", "Solving social problems", "Personal development"],
    followup: [
      "Is entrepreneurship becoming more popular among young Vietnamese?",
      "What are the biggest obstacles to starting a business in Vietnam?",
      "What skills are most important for a successful entrepreneur?"
    ]
  },
  {
    id: 5,
    label: "Technology addiction",
    mindmap_centre: "TECH ADDICTION",
    statement: "Topic: People are becoming too dependent on technology in their daily lives.",
    mindmap: ["Reduced problem-solving skills", "Weaker social connections", "Health problems"],
    followup: [
      "Which technology do you think people depend on most?",
      "What are the signs that someone is too dependent on technology?",
      "What can individuals do to reduce their dependence on technology?"
    ]
  },
  {
    id: 6,
    label: "Automation",
    mindmap_centre: "AUTOMATION",
    statement: "Topic: Automation and robots will create more unemployment in the future.",
    mindmap: ["Replacing manual jobs", "Shifting required skills", "Widening inequality"],
    followup: [
      "Which industries in Vietnam do you think will be most affected by automation?",
      "Do you think governments should slow down automation to protect workers?",
      "How should education systems respond to the rise of automation?"
    ]
  },
  {
    id: 7,
    label: "Digital privacy",
    mindmap_centre: "DIGITAL PRIVACY",
    statement: "Topic: People should be more careful about protecting their personal data online.",
    mindmap: ["Risk of data theft", "Lack of awareness", "Pressure from apps and platforms"],
    followup: [
      "How aware do you think people in Vietnam are about online privacy?",
      "What personal data do you think is most at risk?",
      "What should companies do to better protect users' data?"
    ]
  }
];

export const ANSWERS_B1_SET1: Record<number, AnswerSet> = {
  0: {
    seg1: "I think working from home has more advantage because it give worker three benefit: flexible schedule, they save commuting time, and they can have better work-life balance.",
    seg2: " First, working from home give worker flexible schedule. They can start work when they feel ready and take break when they need. They do not need to follow strict time like in office.",
    seg3: " Second, they save a lot of commuting time. In big city like Ho Chi Minh City, travelling to work can take one or two hour. If people work from home, they save this time every day.",
    seg4: " Third, work-life balance become better. When you work from home, you have more time for family and personal activity. You do not feel as tire as when you travel to office every day.",
    seg5: " So I think company should let worker choose to work from home when their job allow it.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:\n\n1. Lỗi Số nhiều & Danh từ đếm được:\n- "has more advantage" -> "has more advantages"\n- "three benefit" -> "three benefits"\n- "flexible schedule" -> "a flexible schedule"\n- "take break" -> "take breaks"\n- "In big city" -> "In a big city"\n- "one or two hour" -> "one or two hours"\n- "personal activity" -> "personal activities"\n\n2. Lỗi Hòa hợp Chủ ngữ - Động từ:\n- "it give worker" -> "it gives workers"\n- "working from home give" -> "working from home gives"\n\n3. Lỗi Tính từ phân từ:\n- "feel as tire as" -> "feel as tired as"`,
    note_c1: "So với C1: C1 có ví dụ cụ thể (người bạn ở Hà Lan), phân tích tại sao cultural immersion quan trọng, và giải thích language acquisition theo cơ chế 'thinking in it'."
  },
  1: {
    seg1: "I think AI will change the way we work in three important way: it automate repetitive task, it create new kind of job, and people need to learn new skill to work with it.",
    seg2: " First, AI can automate many repetitive task. Job like data entry, checking document, and answering simple question can now be done by AI. This save time for worker to do more important work.",
    seg3: " Second, AI create new kind of job. We need people to build, train, and manage AI system. New job like AI trainer or data analyst become more popular because of AI technology.",
    seg4: " Third, people need to learn new skill because of AI. Old skill may not be useful anymore. People must learn how to work with AI tool and technology to stay relevant in their career.",
    seg5: " So I think AI bring both opportunity and challenge. People and company must prepare well to benefit from AI.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:\n\n1. Lỗi Số nhiều & Danh từ đếm được:\n- "three important way" -> "three important ways"\n- "repetitive task" -> "repetitive tasks"\n- "new kind of job" -> "new kinds of jobs"\n- "new skill" -> "new skills"\n\n2. Lỗi Hòa hợp Chủ ngữ - Động từ:\n- "it automate" -> "it automates"\n- "it create" -> "it creates"`,
    note_c1: "So với C1: C1 phân tích credential như 'filter and proxy', giải thích tại sao network quan trọng, và câu kết cân bằng."
  },
  2: {
    seg1: "I think social media does more harm than good because it spread misinformation, it cause mental health problem, and it reduce people privacy in dangerous way.",
    seg2: " First, social media spread misinformation very fast. People share fake news without checking if it is true. This make many people believe wrong information about health, politics, and other important topic.",
    seg3: " Second, social media cause mental health problem, especially for young people. They compare their life with others and feel unhappy. They spend too much time on social media and feel anxious and depressed.",
    seg4: " Third, social media reduce privacy. Company collect our personal data without we know it. They use this data to advertise to us and can also sell it to other company.",
    seg5: " So I think people should use social media less and government should make stricter rule to control it.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:\n\n1. Lỗi Số nhiều & Danh từ đếm được:\n- "mental health problem" -> "mental health problems"\n- "in dangerous way" -> "in a dangerous way"\n- "other important topic" -> "other important topics"\n\n2. Lỗi Hòa hợp Chủ ngữ - Động từ:\n- "it spread" -> "it spreads"\n- "it cause" -> "it causes"\n\n3. Lỗi Sở hữu cách:\n- "people privacy" -> "people's privacy"`,
    note_c1: "So với C1: C1 mổ xẻ sâu hơn về mô hình kinh tế nền tảng (attention economy) và cấu trúc lại câu hỏi cốt lõi."
  },
  3: {
    seg1: "I think job satisfaction is more important than salary because it give better mental wellbeing, it help worker have long-term motivation, and it lead to better performance at work.",
    seg2: " First, job satisfaction give better mental wellbeing. When you like your job, you feel happy and not stress at work. Your mental health is better and you can enjoy your life more.",
    seg3: " Second, satisfaction at work give long-term motivation. If you love your job, you want to work hard and improve every day. Salary can motivate at first, but it is not enough for long time.",
    seg4: " Third, when worker are satisfied, they perform better. They put more effort and care into their work. The result is higher quality work and more success in their career.",
    seg5: " So I believe people should try to find work they enjoy, not just work that pay well.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:\n\n1. Lỗi Số nhiều & Danh từ đếm được:\n- "it help worker" -> "it helps workers"\n- "when worker are" -> "when workers are"\n\n2. Lỗi Hòa hợp Chủ ngữ - Động từ:\n- "it give" -> "it gives"\n- "work that pay" -> "work that pays"`,
    note_c1: "So với C1: C1 phân tích động lực nội tại (intrinsic motivation) vượt lên trên vật chất tầm thường."
  },
  4: {
    seg1: "I think young people should be encouraged to start their own business because it help the economy grow, they can solve social problem, and they develop themselves through the experience.",
    seg2: " First, young entrepreneur help the economy. When they start business, they create job for other people and pay tax. More business mean stronger economy for the country.",
    seg3: " Second, young people can use business to solve social problem. Some entrepreneur create company to help poor people, protect environment, or improve education. Business can bring positive change to society.",
    seg4: " Third, starting business help young people develop themselves. Even if they fail, they learn important skill like how to manage money, lead people, and handle difficult situation.",
    seg5: " So I think government and school should support young people who want to start their own business.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện:\n\n1. Lỗi Số nhiều:\n- "start their own business" -> "start their own businesses"\n- "solve social problem" -> "solve social problems"\n- "young entrepreneur help" -> "young entrepreneurs help"\n\n2. Lỗi Hòa hợp Chủ ngữ - Động từ:\n- "it help" -> "it helps"`,
    note_c1: "So với C1: C1 phân tích sâu hơn về cơ chế thúc đẩy đổi mới sáng tạo xã hội của doanh nghiệp trẻ."
  },
  5: {
    seg1: "I think people depend on technology too much today and this cause three problem: our problem-solving skill become weaker, our social connection become less deep, and it cause health problem.",
    seg2: " First, depending on technology make problem-solving skill weaker. When we always use GPS for direction or calculator for number, we stop thinking by ourselves. Our brain become lazy.",
    seg3: " Second, technology make social connection weaker. People spend more time on phone than talking to real person. Relationship become less deep and people feel more lonely even they have many online friend.",
    seg4: " Third, too much technology use cause health problem. Looking at screen too long hurt our eye. Sitting with phone also cause back pain. And using phone before sleep make us sleep badly.",
    seg5: " So I think everyone should try to use technology less and spend more time in real life activity.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp:\n\n1. Lỗi Số nhiều:\n- "three problem" -> "three problems"\n- "problem-solving skill" -> "problem-solving skills"\n- "social connection" -> "social connections"\n\n2. Lỗi Hòa hợp:\n- "technology make" -> "technology makes"\n- "our brain become" -> "our brains become"`,
    note_c1: "So với C1: C1 phân tích cơ chế suy giảm nhận thức do sự lệ thuộc thái quá vào thuật toán."
  },
  6: {
    seg1: "I think automation will create more unemployment because machine replace many manual job, worker need new skill that they do not have, and the gap between rich and poor will become bigger.",
    seg2: " First, automation replace many manual job. Factory worker, cashier, and delivery person may lose job because robot and machine can do the same work faster and cheaper.",
    seg3: " Second, worker who lose job need to learn completely new skill. But many worker, especially older worker, find it very difficult to learn new thing. They may not be able to find new job.",
    seg4: " Third, automation make inequality worse. The company that own the machine become richer, but the worker who lose job become poorer. The gap between rich and poor become bigger.",
    seg5: " So I think government must help worker who lose job because of automation by giving them training and financial support.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp:\n\n1. Lỗi Số nhiều:\n- "manual job" -> "manual jobs"\n- "factory worker" -> "factory workers"\n- "lose job" -> "lose their jobs"\n\n2. Lỗi Mạo từ:\n- "between rich and poor" -> "between the rich and the poor"`,
    note_c1: "So với C1: C1 phân tích sự dịch chuyển sâu sắc của cấu trúc lao động dưới sức ép tự động hóa cực đoan."
  },
  7: {
    seg1: "I think people should be more careful about their personal data online because there is risk of data theft, many people are not aware of the danger, and app and platform put pressure on people to share too much.",
    seg2: " First, personal data can be stolen by hacker. If your password is weak or you click on wrong link, hacker can get your personal information and use it to steal money or your identity.",
    seg3: " Second, many people do not know how dangerous it is to share personal data online. They do not read privacy policy and they do not understand how company use their data.",
    seg4: " Third, app and platform are designed to make people share more data. The default setting always share maximum data. It is very difficult to find privacy setting to protect yourself.",
    seg5: " So people should learn to protect their data better, and company should also be more transparent about how they use personal information.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi:\n\n1. Lỗi Mạo từ:\n- "there is risk" -> "there is a risk"\n- "wrong link" -> "the wrong link"\n\n2. Lỗi Số nhiều:\n- "hacker" -> "hackers"\n- "privacy policy" -> "privacy policies"\n- "company" -> "companies"`,
    note_c1: "So với C1: C1 vạch trần mô hình khai thác dữ liệu có hệ thống của các tập đoàn công nghệ lớn."
  }
};

export const ANSWERS_B2_SET1: Record<number, AnswerSet> = {
  0: {
    seg1: "To be honest, I think working from home has more advantages overall. For me, it really comes down to three main things: a flexible schedule, the time saved on commuting, and of course, a better work-life balance.",
    seg2: " First off, on flexibility, when I worked remotely, I could organize my day around when I actually work best. Like, doing focused tasks in the morning and leaving meetings for the afternoon. In a normal office, that's usually just not possible, you know? That alignment makes a massive difference.",
    seg3: " And then there's the time saved on commuting, which is absolutely huge. In a busy city like Ho Chi Minh City, that can easily add up to ninety minutes a day—time that goes right back to you for sleep, exercise, cooking, or just hanging out with family.",
    seg4: " On top of that, your work-life balance definitely improves. Since you don't have to commute, you don't have that physical boundary between work and home anymore, so you have to create your own. And people who do this well really benefit a lot.",
    seg5: " So on balance, I'd say working from home is a really positive trend—but it works best when you're super intentional about setting clear boundaries.",
    note: "B2",
    note_b1: "So với B1: B2 dùng ngữ pháp đúng, giải thích tại sao flexibility có giá trị và phân tích rõ nét cơ chế của work-life balance.",
    note_c1: "So với C1: C1 phân tích sâu hơn về peak performance alignment và nuance của việc thiết lập ranh giới công việc."
  },
  1: {
    seg1: "Yeah, I think AI is genuinely changing the way we work, and three major effects we should keep an eye on are the automation of boring, repetitive tasks, the creation of brand new jobs, and the new skills we all need to learn to stay relevant.",
    seg2: " Starting with automation, tasks that used to take whole teams—like drafting standard reports, sorting data, or answering basic questions—can now be done in minutes. Honestly, I think that's a great thing because it frees people up from boring work.",
    seg3: " Then, we've got new types of jobs showing up alongside the ones disappearing—like AI prompt engineers, quality checkers, and integration specialists. But you see, the transition takes time, and people trying to adapt might find it pretty tough at first.",
    seg4: " Last but not least, these new skill requirements apply to almost every field, not just tech. Being able to work alongside AI tools and double-check their outputs is quickly becoming a basic expectation for everyone nowadays.",
    seg5: " Overall, I'd say AI is a very exciting and positive development. But we definitely need to support workers during this transition so the benefits reach everyone, not just a select few.",
    note: "B2",
    note_b1: "So với B1: B2 giải thích automation dưới góc nhìn 'giải phóng sức lao động', phân tích được độ trễ chuyển đổi (transition lag), và có câu kết tích cực.",
    note_c1: "So với C1: C1 phân tích sâu hơn luận điểm 'tái định hình thay vì loại bỏ' thông qua ví dụ ngành chẩn đoán hình ảnh và câu hỏi về phân phối chi phí xã hội."
  },
  2: {
    seg1: "Well, I believe social media has both great benefits and serious drawbacks, and we have to look at both side-by-side. For me, the three biggest concerns are the spread of fake news, the impact on young people's mental health, and the constant loss of privacy.",
    seg2: " To start with, fake news is a massive problem. These platforms are designed to maximize user engagement, so content that triggers strong emotions spreads like wildfire, whether it's actually true or not. It's a real issue built right into the system.",
    seg3: " And then there's the mental health side of things. The constant comparison with other people's perfect lives and waiting for likes creates a lot of anxiety, especially for teenagers who are still trying to figure out who they are.",
    seg4: " On top of that, online privacy is something most of us have just given up on without really understanding the consequences. I think we need much better digital education so people can make smarter choices about their data.",
    seg5: " So yeah, I'm not saying we should ban social media altogether. But with better platform design, clearer rules, and some real digital literacy, it can definitely be a force for good.",
    note: "B2",
    note_b1: "So với B1: B2 dùng từ vựng và ngữ pháp đa dạng, giải thích misinformation theo cơ chế vận hành của mạng xã hội, có thái độ khách quan.",
    note_c1: "So với C1: C1 mổ xẻ sâu hơn về mô hình kinh tế nền tảng (attention economy) và cấu trúc lại câu hỏi cốt lõi ở phần kết luận."
  },
  3: {
    seg1: "To be honest, I truly believe job satisfaction is way more important than a fat paycheck, and this shows up in three ways: how it affects your mental health, how it keeps you motivated over the years, and how it directly boosts your performance.",
    seg2: " First, when it comes to mental wellbeing, work takes up most of our waking hours. If you spend all that time doing something you hate or find pointless, it really drains your energy. Money brings security, sure, but it can't buy daily happiness.",
    seg3: " Second, for long-term motivation, a high salary is great at first, but that feeling tends to fade. What actually keeps you going year after year is whether you care about the work itself. When you love what you do, you naturally want to grow and improve.",
    seg4: " And finally, the connection to performance is super interesting. When people are happy with their jobs, they get better at them much faster and take more initiative. In the end, that often leads to better results, and honestly, better pay too!",
    seg5: " So my advice is always to look for work that matches your strengths and interests. The financial side usually takes care of itself more often than you'd expect.",
    note: "B2",
    note_b1: "So với B1: B2 lập luận logic mạch lạc, chỉ ra sự suy giảm tác dụng của lương theo thời gian và có tính khuyên răn thực tế.",
    note_c1: "So với C1: C1 phân tích sâu hơn động lực nội tại dưới góc độ tâm lý tự quyết định (Self-Determination Theory)."
  },
  4: {
    seg1: "I think young people should definitely be encouraged to start their own businesses. For me, there are three key benefits: it drives economic growth from the ground up, it allows them to solve real social problems, and it accelerates their personal development like nothing else.",
    seg2: " Firstly, young entrepreneurs are vital for the economy. When they build startups, they don't just employ themselves—they create jobs for others and generate tax revenue. A dynamic ecosystem of small businesses is what keeps a country competitive.",
    seg3: " Secondly, they are uniquely positioned to tackle social issues. Many young founders today are starting social enterprises focused on sustainability, education, or helping marginalized communities. They see business as a tool for positive change, which is very inspiring.",
    seg4: " Lastly, the personal growth is immense. Even if the business eventually fails—as many do—the skills learned in the process, like financial management, leadership, and resilience, are incredibly valuable for the rest of their careers.",
    seg5: " So, while it's highly risky, I believe we should provide strong support networks, like mentorship and seed funding, to help young founders succeed.",
    note: "B2",
    note_b1: "So với B1: B2 phân tích được khía cạnh kinh tế vĩ mô và rủi ro thực tế của việc khởi nghiệp.",
    note_c1: "So với C1: C1 có hệ từ vựng học thuật vượt trội và góc nhìn biện chứng về sự thất bại sáng tạo."
  },
  5: {
    seg1: "I think there's no doubt that we've become too dependent on technology, and this is showing up in three negative ways: our problem-solving skills are slipping, our face-to-face social connections are becoming shallower, and we're seeing real physical health issues.",
    seg2: " To start with problem-solving, we rely so much on instant answers from search engines or navigation apps that we rarely use our own brains to figure things out anymore. Over time, that cognitive laziness makes us less capable of handling unexpected challenges.",
    seg3: " Secondly, our relationships are taking a hit. It's so common now to see people sitting together at dinner, all staring at their phones instead of talking. We have hundreds of online friends, but fewer deep, real-life connections to rely on when things get tough.",
    seg4: " Finally, the health impacts are very real. From eye strain and poor posture to sleep deprivation caused by late-night screen time, our physical wellbeing is being eroded by constant connectivity.",
    seg5: " In conclusion, while tech is incredibly useful, we need to be much more disciplined about unplugging and reclaiming our real-world lives.",
    note: "B2",
    note_b1: "So với B1: B2 dùng từ vựng tự nhiên, lưu loát, và đưa ra lập luận chặt chẽ về mặt nhận thức xã hội.",
    note_c1: "So với C1: C1 phân tích sâu về cơ chế thần kinh học và khủng hoảng cô đơn hiện đại."
  },
  6: {
    seg1: "I believe automation is a massive challenge for the future workforce, and the concerns focus on three main issues: the displacement of manual labor, the rapid shift in required skills, and the widening economic inequality.",
    seg2: " First, manual and routine jobs are the most vulnerable. Factories, retail stores, and logistics centers are rapidly adopting robots and algorithms because they're faster and cheaper than human labor. This leaves low-skilled workers in a very difficult position.",
    seg3: " Second, the transition is happening so fast that many displaced workers struggle to retrain. An older factory worker can't easily become a software engineer or data analyst overnight. This creates a serious structural gap in the labor market.",
    seg4: " Lastly, automation tends to concentrate wealth. The profits go to the corporations that own the technology, while the workers lose their income, making the gap between the rich and the poor even wider.",
    seg5: " So, governments must take a proactive role by investing heavily in lifelong learning and social safety nets to manage this transition.",
    note: "B2",
    note_b1: "So với B1: B2 có cấu trúc rõ ràng, sử dụng thuật ngữ kinh tế xã hội chính xác như 'retrain', 'structural gap'.",
    note_c1: "So với C1: C1 phân tích sâu sắc mối quan hệ giữa tích lũy tư bản công nghệ và sự dịch chuyển của thặng dư lao động."
  },
  7: {
    seg1: "I think digital privacy is one of the most critical issues of our time, and the reasons we need to be extremely careful boil down to the sophisticated risk of data theft, a general lack of user awareness, and the systemic pressure from major apps and platforms.",
    seg2: " First, data theft is no longer just about passwords—it's about identity theft and financial fraud. Hackers can piece together small bits of personal information shared online to gain access to bank accounts or commit crimes in your name.",
    seg3: " Second, most users are surprisingly naive. They agree to complex terms of service without reading them, unknowingly giving companies the right to track their location, browsing history, and personal contacts for targeted advertising.",
    seg4: " Finally, platforms are deliberately engineered to make privacy difficult. The default settings almost always maximize data collection, and navigating the privacy menus to turn these off is often made intentionally confusing.",
    seg5: " Therefore, while individual vigilance is necessary, we also need strong regulation like GDPR to hold tech giants accountable for data protection.",
    note: "B2",
    note_b1: "So với B1: B2 sử dụng các khái niệm bảo mật chuẩn xác, giải thích được động cơ khai thác dữ liệu thương mại.",
    note_c1: "So với C1: C1 đi sâu vào phân tích triết học về chủ nghĩa tư bản giám sát (Surveillance Capitalism)."
  }
};

export const ANSWERS_C1_SET1: Record<number, AnswerSet> = {
  0: {
    seg1: "While remote work is often praised, its impact is highly nuanced. I believe that working from home offers a net positive, primarily driven by three core pillars: optimal peak performance alignment, the complete elimination of unproductive commuting hours, and the structural flexibility required to maintain a sustainable work-life integration.",
    seg2: " First, regarding performance, remote settings empower knowledge workers to align their most demanding tasks with their cognitive peaks. In contrast to the rigid, highly interrupted environment of a traditional open-plan office, working from home allows for extended periods of deep work. For instance, I can schedule complex analytical work during my peak morning hours and relegate administrative tasks or collaborative meetings to the afternoon. This level of autonomy directly translates into superior output quality and job satisfaction.",
    seg3: " Second, the mathematical reality of reclaiming commuting time cannot be overstated. In densely populated urban centers like Ho Chi Minh City, a daily round-trip commute can easily consume up to two hours of grueling, high-stress travel. Reclaiming this time is equivalent to gaining an extra part-time job's worth of personal freedom every week—hours that are immediately reinvested into physical health, familial relationships, or continuous learning.",
    seg4: " Furthermore, remote work facilitates a highly personalized work-life integration. Rather than forcing a artificial, stressful separation between our professional and personal spheres, it allows them to coexist harmoniously. Of course, this requires a high degree of self-regulation to prevent 'work creep'—where the boundaries blur and work bleeds into personal time—but for those who master this discipline, the quality of life improvement is profound.",
    seg5: " Ultimately, the transition to remote work is not merely a temporary perk, but a fundamental shift in how we conceptualize productivity. It transitions us from measuring desk time to valuing actual cognitive contribution.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp liên tục, từ vựng thô sơ, diễn đạt lặp cấu trúc đơn giản.",
    note_c1: "C1 — Điểm cao vì: cấu trúc phức tạp, từ vựng học thuật xuất sắc ('cognitive peaks', 'autonomy', 'work creep'), phân tích đa chiều sâu sắc."
  },
  1: {
    seg1: "The discourse surrounding artificial intelligence in the workplace often fluctuates between utopian and dystopian extremes, but the reality is that AI is fundamentally reshaping professional landscapes through three distinct mechanisms: the systemic automation of cognitive routines, the emergence of highly specialized technological roles, and a profound shift in the baseline skills required across all sectors.",
    seg2: " To begin with, the automation of cognitive routines is eliminating administrative bottlenecks. Tasks that once required substantial human resource hours—such as contract analysis in law, initial medical imaging triage, or standard financial auditing—are now executed by machine learning models with greater speed and comparable accuracy. Far from causing immediate mass technological unemployment, this shift is actually elevating the human role, freeing professionals from cognitive drudgery to focus on high-level strategy, ethics, and interpersonal synthesis.",
    seg3: " Consequently, we are witnessing the birth of a new occupational taxonomy. Roles like AI prompt architects, algorithmic bias auditors, and human-machine integration managers are transitioning from niche tech concepts into mainstream career paths. However, this transition is characterized by a significant frictional lag; the labor market cannot instantaneously reallocate a displaced administrative worker into a high-tech role, presenting a severe socioeconomic challenge.",
    seg4: " This leads to the absolute necessity of dynamic upskilling. In an AI-augmented economy, basic digital literacy is no longer sufficient. Professionals must develop what I call 'meta-skills'—specifically, the capacity to critically evaluate AI-generated outputs, understand algorithmic limitations, and leverage these tools to exponentially amplify their personal leverage and creative output.",
    seg5: " Ultimately, AI is not a static threat to be feared, but an active partner that redefines human utility. The future belongs not to AI alone, nor to unaugmented humans, but to those who learn to operate at the intersection of human empathy and machine intelligence.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp lặp, giải thích sơ sài, thiếu chiều sâu phân tích vĩ mô.",
    note_c1: "C1 — Điểm cao vì: từ vựng học thuật đỉnh cao ('taxonomy', 'frictional lag', 'cognitive drudgery'), lập luận chặt chẽ biện chứng."
  },
  2: {
    seg1: "When evaluating the societal impact of social media, we must move past simplistic binary judgments. I argue that the systemic architecture of these platforms yields a net negative impact on societal wellbeing, driven by three interconnected crises: the industrial-scale proliferation of algorithmic misinformation, the acute degradation of adolescent mental health, and the complete erosion of individual digital privacy.",
    seg2: " First, the proliferation of misinformation is an inherent feature of the platform economy, not a bug. Because these corporations operate on an attention economy model, their algorithms are optimized to maximize user engagement above all else. Outrage, sensationalism, and conspiracy theories generate the highest click-through rates, meaning that falsehoods are structurally prioritized over verified facts. This has severely degraded public discourse and trust in democratic institutions.",
    seg3: " Second, the psychological toll on younger demographics is catastrophic. Social media has replaced organic, low-stakes peer interactions with hyper-curated, quantified popularity contests. The constant exposure to idealized lifestyles, combined with the biochemical feedback loops of notifications and likes, has contributed to a documented surge in clinical anxiety, depression, and body dysmorphia among teenagers.",
    seg4: " Finally, the systematic extraction of personal data has eroded the very concept of privacy. Under the guise of free connectivity, platforms construct deeply invasive behavioral profiles of users, which are then monetized for surveillance capitalism and micro-targeted political manipulation, often without any meaningful user consent.",
    seg5: " In conclusion, addressing this crisis requires a fundamental shift from individual responsibility to systemic reform. We must regulate these platforms as public utilities and teach our citizens rigorous cognitive defense and digital literacy.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: sai lỗi hệ thống danh từ số nhiều, từ vựng hạn chế, diễn dịch Vietlish.",
    note_c1: "C1 — Điểm cao vì: sử dụng các thuật ngữ chuyên sâu ('attention economy', 'surveillance capitalism', 'biochemical feedback loops') để vạch trần cơ chế cốt lõi."
  },
  3: {
    seg1: "The debate between professional fulfillment and financial compensation is central to modern career development. I firmly maintain that job satisfaction is the primary driver of a sustainable career, as evidenced by its profound impact on neurological and mental health, its role as the engine of long-term intrinsic motivation, and its direct correlation with exceptional professional output.",
    seg2: " To begin with, the mental health implications of professional dissatisfaction are severe. Given that we spend roughly a third of our adult lives at work, enduring a toxic or deeply unfulfilling job induces chronic cortisol elevation, leading to burnout, clinical anxiety, and systemic physiological decline. A high salary may offer short-term comfort, but it cannot neurologically offset the daily psychological erosion of doing work that aligns with neither one's values nor strengths.",
    seg3: " Furthermore, job satisfaction is the absolute foundation of intrinsic motivation. According to self-determination theory, human beings require autonomy, competence, and relatedness to thrive. While financial incentives are effective extrinsic motivators, they are subject to rapid hedonic adaptation—the salary bump that excited you last year quickly becomes the baseline expectation. Intrinsic satisfaction, however, creates a self-sustaining loop of curiosity and effort.",
    seg4: " This intrinsic motivation directly dictates the quality of professional performance. Dissatisfied employees typically engage in 'quiet quitting,' doing the absolute minimum required to avoid termination. Conversely, when an individual is genuinely engaged and satisfied, they enter states of 'flow,' leading to spontaneous innovation, higher attention to detail, and a willingness to take calculated risks that drive organizational success.",
    seg5: " Ultimately, prioritizing job satisfaction over immediate financial optimization is not an impractical luxury; it is a highly strategic, long-term decision that yields both superior psychological resilience and, ironically, greater lifetime earning potential.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: giải thích phẳng, lặp cấu trúc, sai lỗi ngữ pháp danh từ đếm được.",
    note_c1: "C1 — Điểm cao vì: liên hệ lý thuyết học thuật ('hedonic adaptation', 'cortisol elevation', 'Self-Determination Theory') vô cùng xuất sắc."
  },
  4: {
    seg1: "Encouraging entrepreneurship among youth is highly beneficial, acting as a catalyst for grassroots economic revitalization, a crucible for solving complex systemic social problems, and an unparalleled fast-track for individual professional evolution.",
    seg2: " First, on economic revitalization, youth-led startups introduce dynamic competition and disruptive innovation into stagnating markets. Unlike established corporations that tend to protect existing rent-seeking models, young entrepreneurs are structurally incentivized to challenge the status quo, creating high-value jobs, attracting venture capital, and fostering local economic resilience.",
    seg3: " Second, modern youth entrepreneurship is uniquely aligned with social utility. We are seeing a generational pivot towards social enterprises that integrate financial sustainability with environmental and humanitarian goals. Whether developing localized circular economy models or leveraging tech for educational access, young founders are demonstrating that market-based solutions can address market failures more rapidly than slow-moving state bureaucracies.",
    seg4: " Finally, the personal growth trajectory is unmatched. Building an enterprise from scratch forces an individual to develop a multidisciplinary skill set—from strategic finance and risk mitigation to empathetic leadership and crisis management—at an accelerated rate. Even in the event of bankruptcy, this 'creative destruction' of personal failure builds a level of pragmatic competence and resilience that no business school curriculum can duplicate.",
    seg5: " While the failure rate of startups is undeniably high, the net positive return in terms of innovation and human capital development makes supporting youth entrepreneurship an essential policy directive for any forward-thinking nation.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp số nhiều dày đặc, từ vựng nghèo nàn.",
    note_c1: "C1 — Điểm cao vì: hệ từ vựng chuyên sâu ('rent-seeking models', 'generational pivot', 'creative destruction'), lập luận sắc sảo."
  },
  5: {
    seg1: "Our relationship with modern digital technology has evolved from convenient utility into a deep cognitive dependency. I argue that this dependency poses a critical threat to human development, manifesting as the systematic atrophy of our problem-solving capabilities, the fragmentation of organic social fabric, and severe, compounding physical health crises.",
    seg2: " To begin with, cognitive atrophy is a direct consequence of algorithmic delegation. By outsourcing our navigation to GPS, our calculations to computers, and our memory retention to search engines, we are actively underutilizing the neural pathways responsible for spatial awareness, critical analysis, and memory consolidation. This reliance creates a fragile population that is highly vulnerable when digital systems fail or feed them biased information.",
    seg3: " Secondly, the hyper-connectivity of tech has ironically produced an epidemic of profound loneliness. Social media platforms have replaced low-stakes, high-empathy physical interactions with highly-curated, performative, and transactional digital exchanges. This biochemical hacking—relying on dopamine loops from likes and views—creates an superficial sense of connection while structurally degrading our capacity for deep, face-to-face vulnerability and emotional resonance.",
    seg4: " Lastly, the physical toll is systemic and compounding. The chronic blue light exposure disrupts circadian rhythms, leading to systemic sleep deficits. Concurrently, the sedentary, screen-focused lifestyle is driving a silent crisis of repetitive strain injuries, poor posture, and metabolic disorders that will burden healthcare systems for generations.",
    seg5: " Ultimately, resolving this crisis is not about luddite rejection of technology, but about reclaiming cognitive sovereignty. We must transition from passive, algorithmically-driven consumers into conscious, intentional masters of our digital tools.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: Vietlish, sai lỗi ngữ pháp liên từ cơ bản 'even' thay cho 'even though'.",
    note_c1: "C1 — Điểm cao vì: lập luận triết lý sâu sắc, từ vựng xuất sắc ('circadian rhythms', 'Luddite rejection', 'cognitive sovereignty')."
  },
  6: {
    seg1: "The rapid advance of automation is restructuring global labor markets at an unprecedented pace. I contend that this technological shift presents a profound threat to social stability, driven by the mass displacement of manual and routine labor, a deep frictional training mismatch, and the structural acceleration of economic inequality.",
    seg2: " First, the displacement mechanism is structurally different from historical industrial revolutions. Previously, automation replaced muscle power, allowing humans to transition to cognitive tasks. Today, AI and advanced robotics are automating cognitive routines themselves. In sectors like retail, logistics, manufacturing, and even legal document processing, machines offer near-zero marginal costs and zero downtime, rendering human labor economically uncompetitive in routine roles.",
    seg3: " Second, this displacement is exacerbated by a severe retraining mismatch. The assumption that a displaced factory worker or checkout clerk can simply be retrained into a cyber-security analyst or machine learning engineer is highly unrealistic. The transition requires years of intensive, costly education, leaving a vast demographic of low-and-middle-skilled workers structurally unemployed with obsolete skills.",
    seg4: " Finally, automation acts as an inequality multiplier. The economic surplus generated by automated systems is captured almost entirely by a small elite of technology owners and capital investors, while the wages of displaced workers collapse to zero. This accelerates the polarization of society into a highly affluent tech-gentry and a permanently disenfranchised underclass.",
    seg5: " To prevent widespread social fragmentation, we must move beyond outdated industrial-era employment models and actively explore radical systemic solutions, such as Universal Basic Income and state-funded retraining infrastructures.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: giải thích lặp từ, lỗi ngữ pháp mạo từ cho danh từ tập hợp 'rich/poor'.",
    note_c1: "C1 — Điểm cao vì: cấu trúc phức tạp, từ vựng kinh tế chuyên sâu ('marginal costs', 'inequality multiplier', 'Universal Basic Income')."
  },
  7: {
    seg1: "In our hyper-connected ecosystem, digital privacy has transitioned from a personal preference into a fundamental human right under siege. I believe that safeguarding our personal data requires radical systemic intervention, necessitated by the highly sophisticated methods of data exploitation, a widespread cognitive deficit in user awareness, and the predatory design architectures of modern digital platforms.",
    seg2: " To begin with, data exploitation has evolved far beyond simple hacking into highly advanced behavioral manipulation. By harvesting seemingly insignificant digital breadcrumbs—such as search history, facial expressions, and location data—data brokers construct incredibly precise psychological profiles of individuals. These profiles are then weaponized to manipulate everything from consumer purchasing decisions to democratic elections through hyper-targeted disinformation campaigns.",
    seg3: " Secondly, there is a profound cognitive deficit regarding digital literacy. The vast majority of internet users suffer from 'privacy fatigue,' blindly clicking 'accept' on unreadable, multi-page terms of service agreements. This creates a false illusion of consent, where users systematically surrender their constitutional privacy rights in exchange for trivial convenience.",
    seg4: " Finally, the digital landscape is actively engineered to exploit this vulnerability. Through 'dark patterns'—deceptive user interface designs—companies deliberately make privacy settings opaque and difficult to locate. They employ sophisticated psychological tricks to nudge users into maximizing data exposure, turning platform access into a transactional trap.",
    seg5: " Ultimately, relying on individual caution is a failed strategy against an asymmetric threat. We must implement rigorous, state-level regulatory frameworks that establish data sovereignty and legally mandate privacy-by-default architectures.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lặp cấu trúc, sai lỗi ngữ pháp 'default setting always share' thiếu -s.",
    note_c1: "C1 — Điểm cao vì: từ vựng học thuật xuất sắc ('privacy fatigue', 'dark patterns', 'asymmetric threat', 'data sovereignty'), lập luận triết lý cao."
  }
};

// ==========================================
// SET 2: EDUCATION & SOCIETY (Giáo dục & Xã hội)
// ==========================================

export const TOPICS_SET2: Topic[] = [
  {
    id: 0,
    label: "Studying abroad",
    mindmap_centre: "STUDYING ABROAD",
    statement: "Topic: Students should be encouraged to study abroad.",
    mindmap: ["Gaining independence", "Experiencing new cultures", "Improving language skills"],
    followup: [
      "How common is it for Vietnamese students to study abroad?",
      "What are the biggest challenges for students living overseas?",
      "Do you think studying abroad is worth the cost?"
    ]
  },
  {
    id: 1,
    label: "University education",
    mindmap_centre: "UNIVERSITY",
    statement: "Topic: A university degree is essential for success in life.",
    mindmap: ["Broader career options", "Developing critical thinking", "Building a social network"],
    followup: [
      "How important is a university degree in Vietnam's job market today?",
      "Do you think vocational training is a good alternative to university?",
      "What can universities do to better prepare students for work?"
    ]
  },
  {
    id: 2,
    label: "Teachers' role",
    mindmap_centre: "TEACHERS",
    statement: "Topic: Teachers play the most important role in a child's education.",
    mindmap: ["Inspiring curiosity", "Building character", "Providing guidance"],
    followup: [
      "What qualities make a great teacher in your view?",
      "How has the role of teachers changed with technology?",
      "Do you think parents or teachers have more influence on a child's development?"
    ]
  },
  {
    id: 3,
    label: "Volunteering",
    mindmap_centre: "VOLUNTEERING",
    statement: "Topic: Young people should spend time doing voluntary work.",
    mindmap: ["Helping the community", "Developing empathy", "Gaining work experience"],
    followup: [
      "Is volunteering popular among young people in Vietnam?",
      "What kinds of voluntary work do people in your area do?",
      "Should volunteering be made compulsory for students?"
    ]
  },
  {
    id: 4,
    label: "Women in leadership",
    mindmap_centre: "WOMEN IN LEADERSHIP",
    statement: "Topic: More women should be encouraged to take on leadership roles.",
    mindmap: ["Diverse perspectives", "Equal opportunities", "Role models for girls"],
    followup: [
      "How well-represented are women in leadership positions in Vietnam?",
      "What barriers do women still face in reaching senior roles?",
      "What can organisations do to promote gender equality at work?"
    ]
  },
  {
    id: 5,
    label: "Cultural preservation",
    mindmap_centre: "CULTURE",
    statement: "Topic: It is important to preserve traditional culture in modern society.",
    mindmap: ["Maintaining national identity", "Passing down values", "Attracting tourism"],
    followup: [
      "Which aspects of Vietnamese culture do you think are most at risk of disappearing?",
      "How can young people be encouraged to value traditional culture?",
      "Do you think globalisation has had a positive or negative effect on local cultures?"
    ]
  },
  {
    id: 6,
    label: "Gap year",
    mindmap_centre: "GAP YEAR",
    statement: "Topic: Taking a gap year before university can be beneficial for young people.",
    mindmap: ["Building life skills", "Gaining clarity on goals", "Reducing burnout"],
    followup: [
      "Is taking a gap year common in Vietnam?",
      "What would you do if you had a year free between school and university?",
      "What are the risks of taking a gap year?"
    ]
  },
  {
    id: 7,
    label: "Immigration",
    mindmap_centre: "IMMIGRATION",
    statement: "Topic: Immigration has more benefits than drawbacks for a country.",
    mindmap: ["Filling labour shortages", "Cultural enrichment", "Economic contribution"],
    followup: [
      "Has immigration had a noticeable impact on Vietnam?",
      "What challenges do immigrants typically face in a new country?",
      "Do you think countries should have stricter or more open immigration policies?"
    ]
  }
];

export const ANSWERS_B1_SET2: Record<number, AnswerSet> = {
  0: {
    seg1: "I think students should be encouraged to study abroad because it give them three important benefit: they become more independent, they experience new culture, and their language skill improve a lot.",
    seg2: " First, living alone in other country make students more independent. They must cook, clean, manage money, and solve problem by themselves. They learn to take care of themselves without parent help.",
    seg3: " Second, they can experience different culture. They can see how people in other country live, what they eat, and what they believe. This help them become more open-minded.",
    seg4: " Third, their language skill improve very fast. When they are surrounded by foreign language every day, they practice all the time without realising it. They become much more fluent.",
    seg5: " So I think studying abroad is very good experience for young people if they have the chance.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:\n\n1. Lỗi Số nhiều & Danh từ đếm được:\n- "three important benefit" -> "three important benefits"\n- "experience new culture" -> "experience new cultures"\n- "their language skill improve" -> "their language skills improve"\n- "solve problem" -> "solve problems"\n\n2. Lỗi Hòa hợp Chủ ngữ - Động từ:\n- "it give them" -> "it gives them"\n- "living alone... make" -> "living alone... makes"\n\n3. Lỗi Sở hữu cách:\n- "without parent help" -> "without parents' help"`,
    note_c1: "So với C1: C1 có ví dụ cụ thể (người bạn ở Hà Lan), phân tích tại sao cultural immersion quan trọng, và giải thích language acquisition theo cơ chế 'thinking in it'."
  },
  1: {
    seg1: "I think university degree is very important for success because it open three opportunity for student: more career choice, better thinking skill, and good social network.",
    seg2: " First, degree give student more career choice. Many job require degree as minimum qualification. Without degree, student cannot apply for many important position in company or government.",
    seg3: " Second, university help student develop critical thinking. They learn to analyse problem, research information, and form their own opinion. This skill is useful in every kind of job.",
    seg4: " Third, student can build social network at university. They make friend with classmate and professor who can help them in future career. These connection are very valuable.",
    seg5: " So I believe going to university is still very important for most young people today.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp & Cách cải thiện của bài nói B1:\n\n1. Lỗi Số nhiều & Danh từ đếm được:\n- "university degree" -> "a university degree"\n- "three opportunity" -> "three opportunities"\n- "for student" -> "for students"\n- "more career choice" -> "more career choices"\n- "thinking skill" -> "thinking skills"\n\n2. Lỗi Hòa hợp:\n- "it open" -> "it opens"\n- "university help" -> "university helps"`,
    note_c1: "So với C1: C1 phân tích credential như 'filter and proxy', giải thích tại sao network quan trọng, và câu kết cân bằng."
  },
  2: {
    seg1: "I think teachers play the most important role in education because they inspire students, they help build student character, and they provide personal guidance that student need.",
    seg2: " First, good teacher can inspire student to love learning. When teacher is enthusiastic about subject, student feel excited too. A passionate teacher can change how student feel about school.",
    seg3: " Second, teacher help build student character. They teach student to be honest, responsible, and work hard. These value are as important as academic knowledge.",
    seg4: " Third, teacher provide personal guidance. They notice when student struggle and give advice. They help student choose right path in study and in life.",
    seg5: " So I believe teacher is still most important person in education even with technology today.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi ngữ pháp:\n\n1. Lỗi Số nhiều:\n- "build student character" -> "build students' character"\n- "guidance that student need" -> "guidance that students need"\n- "good teacher can" -> "good teachers can"\n\n2. Lỗi Song hành:\n- "be honest, responsible, and work hard" -> "be honest, responsible, and hard-working"`,
    note_c1: "So với C1: C1 có ví dụ cá nhân sinh động (teacher who was 'contagious'), phân tích tại sao character-building là 'quiet', và giải thích tại sao guidance là human skill."
  },
  3: {
    seg1: "I think young people should spend time doing voluntary work because it help the community, it develop empathy, and it give them useful work experience.",
    seg2: " First, volunteering help the community. Volunteer can help poor people, clean environment, or teach children who do not have good education. This make society better.",
    seg3: " Second, volunteering develop empathy. When you work with people who have difficulty in life, you understand their problem better. You become more kind and patient.",
    seg4: " Third, volunteering give young people work experience. They learn how to communicate, work in team, and manage task. These skill are very useful for future job.",
    seg5: " So I think all young people should try volunteering at least once in their life.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi:\n\n1. Lỗi Hòa hợp:\n- "it help" -> "it helps"\n- "it develop" -> "it develops"\n- "it give" -> "it gives"\n\n2. Lỗi Mạo từ & Số nhiều:\n- "clean environment" -> "clean the environment"\n- "work in team" -> "work in a team"\n- "manage task" -> "manage tasks"`,
    note_c1: "So với C1: C1 có ví dụ từ trải nghiệm NGO cụ thể, phân tích tại sao empathy từ experience khác với từ sách, và câu kết có lập trường."
  },
  4: {
    seg1: "I think more women should be in leadership position because it bring diverse perspective, it create equal opportunity, and it give young girl positive role model.",
    seg2: " First, women bring different perspective to leadership. They think about problem in different way from men. This diversity help team make better decision.",
    seg3: " Second, having more women in leadership create equal opportunity. Everyone deserve chance to lead, not only men. Company should choose leader based on ability, not gender.",
    seg4: " Third, successful women in leadership are role model for young girl. When girl see women in high position, they believe they can also achieve the same in future.",
    seg5: " So I think company and government should work harder to promote more women into leadership role.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi:\n\n1. Lỗi Số nhiều:\n- "leadership position" -> "leadership positions"\n- "diverse perspective" -> "diverse perspectives"\n- "young girl" -> "young girls"\n\n2. Lỗi Hòa hợp:\n- "it bring" -> "it brings"\n- "diversity help" -> "diversity helps"\n- "Everyone deserve" -> "Everyone deserves"`,
    note_c1: "So với C1: C1 dùng research để hỗ trợ diverse perspectives, giải thích cơ chế của role model effect, và câu kết thực dụng."
  },
  5: {
    seg1: "I think we should preserve traditional culture because it maintain our national identity, it pass down important value to next generation, and it attract tourist to our country.",
    seg2: " First, traditional culture help maintain national identity. Culture show who we are as a people. Our festival, music, and tradition make Vietnamese people different from other nation.",
    seg3: " Second, culture pass down important value. Through traditional festival and custom, young people learn to respect elder, love family, and be proud of their country.",
    seg4: " Third, traditional culture attract tourist. Many visitor come to Vietnam to see traditional dance, craft, and food. This bring money to local community and help economy.",
    seg5: " So I believe everyone should try to learn about and participate in traditional culture to keep it alive.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi:\n\n1. Lỗi Số nhiều:\n- "pass down important value" -> "passes down important values"\n- "attract tourist" -> "attracts tourists"\n- "other nation" -> "other nations"\n\n2. Lỗi Hòa hợp:\n- "it maintain" -> "it maintains"\n- "traditional culture help" -> "traditional culture helps"`,
    note_c1: "So với C1: C1 dùng ví dụ Tết để giải thích identity mechanism, phân biệt 'participation' và 'instruction' cho values."
  },
  6: {
    seg1: "I think taking gap year before university can be beneficial because it help student build life skill, it give them clarity about their goal, and it reduce burnout from too much studying.",
    seg2: " First, gap year help student build life skill. When they travel or work, they learn to manage money, cook, and solve problem in real situation. These are skill that school do not teach.",
    seg3: " Second, gap year give student clarity about their goal. When they take time to explore, they understand better what they want to study and what career they want in future.",
    seg4: " Third, gap year help reduce burnout. After 12 year of studying, student need rest and recovery. Gap year give them time to relax before they start difficult university study.",
    seg5: " So I think gap year is good idea for student who want to prepare themselves better for university life.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi:\n\n1. Lỗi Mạo từ:\n- "taking gap year" -> "taking a gap year"\n- "is good idea" -> "is a good idea"\n\n2. Lỗi Số nhiều:\n- "it help student" -> "it helps students"\n- "life skill" -> "life skills"\n- "12 year" -> "12 years"`,
    note_c1: "So với C1: C1 có ví dụ người bạn cụ thể, phân tích tại sao clarity quan trọng cho university experience, và giải thích burnout."
  },
  7: {
    seg1: "I think immigration have more benefit than problem for a country because it fill labour shortage, it enrich the culture, and immigrant also make important economic contribution.",
    seg2: " First, immigrant fill labour shortage. In many country, there are job that local people do not want to do or there are not enough worker. Immigrant fill these important position.",
    seg3: " Second, immigrant bring cultural enrichment. They bring their food, music, festival, and tradition. This make the country more interesting and diverse for everyone.",
    seg4: " Third, immigrant contribute to economy. They pay tax, start business, and create job. Many immigrant work very hard and help country become more prosperous.",
    seg5: " So I believe country should welcome immigrant and help them integrate into society.",
    note: "B1",
    note_b1: `Phân tích chi tiết lỗi:\n\n1. Lỗi Hòa hợp:\n- "immigration have" -> "immigration has"\n- "it fill" -> "it fills"\n- "it enrich" -> "it enriches"\n\n2. Lỗi Số nhiều:\n- "more benefit than problem" -> "more benefits than problems"\n- "In many country" -> "In many countries"\n- "immigrant" -> "immigrants"`,
    note_c1: "So với C1: C1 phân tích labour shortage theo structural function, giải thích cultural enrichment theo creative cross-pollination."
  }
};

export const ANSWERS_B2_SET2: Record<number, AnswerSet> = {
  0: {
    seg1: "I think students should be encouraged to study abroad, and the three main advantages are the independence it develops, the cultural experience you cannot get any other way, and the improvement in language skills from being surrounded by the language every day.",
    seg2: " On independence, living alone in another country teaches you to manage your own life very quickly. A friend of mine studied in the Netherlands, and what I noticed when she came back was how much more confident she was — not just academically, but in making decisions on her own. That came from the experience, not from any course.",
    seg3: " Cultural immersion also changes how you see your own culture. When you live inside a different set of social norms, you notice things about your own background that you had always taken for granted. That shift in perspective is something you cannot get from books alone.",
    seg4: " And language improvement through daily use is much faster than classroom learning. At some point, you stop translating in your head and start thinking in the language. That happens through real use, not through grammar exercises.",
    seg5: " If the opportunity is there, I would strongly encourage it. The experience is worth considerably more than the cost.",
    note: "B2",
    note_b1: "So với B1: B2 dùng ngữ pháp đúng, có ví dụ cụ thể từ người bạn, và giải thích tại sao mỗi ý quan trọng.",
    note_c1: "So với C1: C1 phân tích sâu hơn về cultural immersion mechanism và language acquisition."
  },
  1: {
    seg1: "I think a university degree still matters, and the value shows up in three clear ways: the career access it provides, the way it develops your thinking skills, and the professional network you build while you are there.",
    seg2: " On career access, in many fields you simply cannot get in without a degree. Medicine, law, and engineering are clear examples. Even in other fields, having a degree tends to make the early stages of your career easier.",
    seg3: " University also develops your thinking skills in ways that are hard to replicate elsewhere. At its best, it teaches you to evaluate information carefully, build clear arguments, and work through difficult problems. These skills are useful in almost every professional context.",
    seg4: " And the network you build at university can be very valuable. The friendships and connections you make with classmates and lecturers can open doors years later. These relationships tend to last because you formed them during an important period of your life.",
    seg5: " A degree is not the only path, and it does not suit everyone. But for most people, it is a genuinely worthwhile investment.",
    note: "B2",
    note_b1: "So với B1: B2 dùng ngữ pháp đúng, giải thích tại sao credential matters và network quan trọng.",
    note_c1: "So với C1: C1 phân tích credential như 'filter', giải thích critical thinking như transferable skill."
  },
  2: {
    seg1: "I think teachers play a very important role, and it is actually three quite different roles combined: inspiring genuine interest in a subject, shaping character in ways that go beyond the classroom, and providing personal guidance that no technology can give.",
    seg2: " On inspiring interest, the teacher I remember most was genuinely passionate about her subject, and that passion was infectious. I came out of her lessons wanting to know more, and that attitude stayed with me long after I left school.",
    seg3: " Character development happens in more subtle ways — through how a teacher responds to mistakes, what they show about persistence and treating others fairly. Students absorb all of this without it ever being said out loud.",
    seg4: " And the personal guidance a good teacher provides is something no app can replicate. A teacher who knows you well enough to notice when something is wrong, or to push you when you are not trying hard enough — that requires a real human relationship.",
    seg5: " As more information becomes available online, I think teachers actually become more important, not less. Content is easy to find. What is rare is someone who makes you genuinely care about it.",
    note: "B2",
    note_b1: "So với B1: B2 có ví dụ cá nhân sinh động và phân tích character-building rõ ràng.",
    note_c1: "So với C1: C1 phân tích sâu hơn về tại sao guidance cần 'accumulated knowledge'."
  },
  3: {
    seg1: "I think volunteering is one of the most valuable things a young person can do, and the benefits come from three different directions: the impact on the community, the empathy it develops, and the practical work experience you gain.",
    seg2: " On community impact, when I volunteered at a tutoring programme, I could see the difference week by week. The children I worked with really needed that support. That kind of direct impact on someone's life is something you rarely experience in a regular job.",
    seg3: " The development of empathy was what surprised me most. Reading about people in difficult situations is very different from actually working alongside them. When you do that, you stop seeing general categories and start seeing specific people. That understanding is much more real and lasting.",
    seg4: " And the work experience is more useful than it might seem. Communication under pressure, working with limited resources, taking responsibility — these are skills that matter a lot in professional life.",
    seg5: " I would not make it compulsory, though. Volunteering works best when it comes from a genuine desire to help, not from an obligation.",
    note: "B2",
    note_b1: "So với B1: B2 có ví dụ cá nhân cụ thể và phân tích tại sao empathy từ experience khác với từ reading.",
    note_c1: "So với C1: C1 phân tích sâu hơn về lasting empathy và why forced volunteering fails."
  },
  4: {
    seg1: "I think more women in leadership is clearly the right direction, and the case comes from three angles: it brings more varied perspectives to decisions, it is a matter of basic equal opportunity, and it creates role models for younger generations.",
    seg2: " On varied perspectives, when leadership teams include people with different backgrounds and experiences, they tend to make better decisions. More questions get asked, and more potential problems get noticed. Research on this is fairly consistent.",
    seg3: " The equal opportunity argument is straightforward. Women are equally capable and equally qualified. The barriers that remain — things like unconscious bias and informal networks — are structural problems that can be fixed.",
    seg4: " And the role model effect is powerful. When a young girl grows up seeing women in real positions of authority, her sense of what is possible for her grows. That influence builds across generations.",
    seg5: " Change in this area is slow, but it is happening. Organisations that support it are building stronger and more effective teams.",
    note: "B2",
    note_b1: "So với B1: B2 dùng research để hỗ trợ varied perspectives và phân tích role model effect.",
    note_c1: "So với C1: C1 phân tích sâu hơn về groupthink avoidance và 'internal sense of possibility'."
  },
  5: {
    seg1: "I think cultural preservation matters, and the reasons come from three directions: it maintains national identity, it passes important values between generations in ways that formal education cannot, and it attracts tourism that benefits local communities.",
    seg2: " On national identity, culture is how a community understands itself over time — through festivals, language, food, and shared traditions. Tet is a good example: it is not just a holiday. It carries values about family and new beginnings that are passed on naturally through participation.",
    seg3: " Values transmission is different from instruction. Young people who actually take part in traditional practices absorb things that a classroom lesson cannot teach. The experience itself carries the lesson.",
    seg4: " And authentic tourism is a real benefit. Genuine cultural heritage draws visitors and creates economic reasons to keep traditions alive. The key word is 'authentic' — if cultural preservation becomes a performance without a real community, it often ends up destroying what it was trying to protect.",
    seg5: " The goal should be keeping culture genuinely alive and relevant. A living culture is very different from one that is just preserved on display.",
    note: "B2",
    note_b1: "So với B1: B2 dùng ví dụ Tết, phân biệt participation và instruction cho values.",
    note_c1: "So với C1: C1 phân tích sâu hơn về cơ chế của từng ý và tái định nghĩa 'preservation'."
  },
  6: {
    seg1: "I think a gap year before university can be genuinely valuable, and when it works well it provides three things: real life skills, greater clarity about what you want from your education, and some recovery from years of continuous study.",
    seg2: " On life skills, when you are out in the world without a fixed schedule, managing your own money and dealing with unexpected problems, you develop practical skills very quickly. A friend spent her gap year on a community project and came back much more capable and confident than before.",
    seg3: " The clarity that can come from a gap year is also very valuable. She started university knowing what she wanted to study and, more importantly, why. That sense of purpose made a real difference to how much she got out of her studies.",
    seg4: " And the recovery argument is genuine. After years of following instructions, a year of directing your own time is not wasted — it is a chance to reconnect with your own curiosity and motivation.",
    seg5: " I would encourage a gap year, but with a clear plan. The year does not do the work by itself — you have to make it purposeful.",
    note: "B2",
    note_b1: "So với B1: B2 có ví dụ người bạn cụ thể và phân tích tại sao clarity quan trọng.",
    note_c1: "So với C1: C1 phân tích sâu hơn về recovery như 'reconnecting with curiosity'."
  },
  7: {
    seg1: "I think immigration benefits receiving countries more than it costs them, and the case rests on three things: it fills gaps in the labour market, it enriches culture in ways that build over time, and the economic contribution is more significant than people often realise.",
    seg2: " On labour shortages, in healthcare, agriculture, construction, and hospitality, many countries do not have enough local workers to fill available positions. Immigrants take on roles that would otherwise go unfilled. That is a genuine need, not a minor contribution.",
    seg3: " Cultural enrichment is real, even if it is harder to measure. The food, music, ideas, and different ways of solving problems that migration brings have historically produced a lot of creativity. Cities that have been open to immigration tend to be the most dynamic.",
    seg4: " And economically, the evidence from most countries shows a positive overall contribution. Immigrants generally pay taxes, start businesses, and use public services less in their early years.",
    seg5: " The challenges — helping people integrate, managing housing — are real and need attention. But they are problems that can be managed. They are not reasons to close the door.",
    note: "B2",
    note_b1: "So với B1: B2 phân tích labour shortage theo structural function và dẫn chứng kinh tế cụ thể.",
    note_c1: "So với C1: C1 phân tích sâu hơn về 'productive cross-pollination' và fiscal burden narrative."
  }
};

export const ANSWERS_C1_SET2: Record<number, AnswerSet> = {
  0: {
    seg1: "Studying abroad is one of those experiences that changes you in ways that are hard to fully predict, and the three things it does best are building genuine independence, providing cultural immersion you cannot replicate any other way, and developing language skills in a way no classroom can match.",
    seg2: " Independence is the one that happens fastest and goes deepest. When you are in another country without familiar systems or family support, you learn to manage your own life very quickly. A close friend did her postgraduate degree in the Netherlands, and what struck me when she returned was not the qualification — it was how differently she handled uncertainty. She had learned to navigate unfamiliar situations and make decisions without being sure of the outcome. That came from necessity, not from any course.",
    seg3: " Cultural immersion, when it is genuine, reshapes how you see your own background. Living inside a different set of assumptions — different social norms, professional expectations, ways of relating to people — makes you realise how much of what you take for granted at home is not universal. That shift in perspective is genuinely hard to develop any other way.",
    seg4: " And language development through daily immersion is on a different level from classroom learning. At some point, you stop translating and start actually thinking in the language. That is a different cognitive experience, and once you reach it, it tends to stay with you.",
    seg5: " I would strongly encourage it — not because foreign is automatically better, but because genuine exposure to difference is one of the most reliable ways to grow as a person.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích rất ngắn, không có ví dụ cụ thể.",
    note_c1: "C1 — Điểm cao vì: ví dụ cụ thể với chi tiết tâm lý, từ vựng phong phú ('immersion', 'cognitive', 'assumptions'), phân tích mỗi ý theo mechanism."
  },
  1: {
    seg1: "The question of whether a university degree is essential is genuinely harder to answer than it used to be, but the value case still rests on three distinct things: the career access it provides, the critical thinking it develops, and the professional network it helps you build.",
    seg2: " On career access, in many fields the degree still functions as a basic entry requirement. In medicine, law, and engineering, there is no realistic alternative. Even in fields where it is less strictly required, not having one tends to create friction early in your career, when you have the fewest other credentials to point to.",
    seg3: " The development of critical thinking is where I think university is most undervalued. At its best, it teaches you to evaluate information carefully, build well-reasoned arguments, and engage with complex problems. These are not subject-specific skills — they transfer to every professional context.",
    seg4: " And the network you build is something people often only appreciate years later. The relationships formed at university — with classmates, lecturers, and people slightly further ahead in their careers — can shape your professional path for a long time. They tend to be strong because they were formed during a demanding, shared period of life.",
    seg5: " A degree is not the only route, and 'essential' overstates it for many people. But genuinely valuable across multiple dimensions — yes, I think so.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích ngắn, không có ví dụ.",
    note_c1: "C1 — Điểm cao vì: từ vựng phong phú ('credential', 'friction', 'formative'), phân tích critical thinking như transferable skill, câu kết cân bằng."
  },
  2: {
    seg1: "Teachers matter enormously, and the interesting question is not whether they are important but in what ways. I would identify three distinct roles: inspiring genuine curiosity, shaping character in ways that go beyond any curriculum, and providing personal guidance that no technology can replicate.",
    seg2: " Curiosity is the one I feel most personally. The teacher I remember most from school communicated genuine fascination with her subject, and that was contagious in a way that no lesson plan can engineer. I left her classes wanting to know more, and that attitude lasted well beyond anything she specifically taught me. One person changed my relationship with an entire subject.",
    seg3: " Character development happens more subtly. It comes through how a teacher responds to failure in the room, what they model about persistence and treating others fairly, how they handle a student who is struggling. Students absorb all of this without it being stated. You cannot write it into a lesson plan.",
    seg4: " And the guidance function is the most personal and probably the most irreplaceable. A teacher who knows a student well enough to notice when something is wrong, to push them when they are holding back, to give advice that is specifically tailored to them — that requires a real, ongoing relationship.",
    seg5: " As information becomes more freely available, I think the human role in teaching becomes more important, not less. Content is everywhere. The person who makes you genuinely care about it is rare.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích ngắn, không có ví dụ cụ thể.",
    note_c1: "C1 — Điểm cao vì: ví dụ cá nhân chi tiết, từ vựng phong phú ('contagious', 'curriculum', 'irreplaceable'), câu kết tương phản đáng nhớ."
  },
  3: {
    seg1: "Volunteering is genuinely one of the most valuable things a young person can do, and the value operates across three dimensions: direct community impact, the development of empathy through real experience, and work skills that are more transferable than they might appear.",
    seg2: " On community impact, I spent time volunteering with an organisation that worked with migrant workers. The directness of the impact was something I had not expected. These were people navigating systems that were not designed with them in mind, and being able to help in practice — not just in theory — felt genuinely different from most things I had done up to that point.",
    seg3: " The empathy that developed was the most surprising part. You can read about inequality and have strong views on it, but still think in general terms. When you work alongside people dealing with real difficulties every day, you start seeing specific people with specific circumstances. That kind of understanding is more lasting and more useful than anything developed through reading alone.",
    seg4: " And the work experience is more transferable than it might appear — communication under real pressure, problem-solving with limited resources, managing relationships with people from very different backgrounds. These skills often matter more in professional life than what you gain from a formal internship.",
    seg5: " I would not make it compulsory, though. There is something self-defeating about forced generosity — it tends to produce resistance rather than genuine engagement. The value comes from the choice to show up.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích rất ngắn, không có ví dụ cụ thể.",
    note_c1: "C1 — Điểm cao vì: ví dụ từ real experience, từ vựng phong phú ('circumstances', 'transferable', 'resistance'), phân tích empathy theo 'specific people vs general terms'."
  },
  4: {
    seg1: "More women in leadership is clearly the right direction, and the case rests on three things: the more varied perspectives it brings, the equal opportunity it represents, and the role models it creates for the next generation.",
    seg2: " On varied perspectives, the research on this is fairly consistent. More mixed leadership teams tend to avoid certain patterns of failure — overconfidence, blind spots about groups not represented in the room — because different experiences generate different questions. Asking the right questions is often more valuable than having ready answers. This is a practical argument as much as a fairness one.",
    seg3: " Equal opportunity is simpler but just as important. Women are equally capable and equally qualified. The barriers that remain are structural — informal networks, bias in promotion decisions, care responsibilities that fall more heavily on women. Identifying these as structural problems is what makes them solvable.",
    seg4: " The role model effect works most gradually but perhaps most powerfully. When a young woman grows up seeing women in genuine positions of authority, her sense of what is possible for her quietly expands. That influence builds across generations.",
    seg5: " Structural change is slow, and cultural change is slower still. But organisations that take this seriously are building more effective teams. The talent is there — the systems just need to catch up.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích rất ngắn, không có dẫn chứng.",
    note_c1: "C1 — Điểm cao vì: từ vựng phong phú ('overconfidence', 'structural', 'gradually'), giải thích groupthink avoidance, câu kết tích cực."
  },
  5: {
    seg1: "Cultural preservation matters, and it is worth being clear about what that means. The word 'preservation' can suggest that culture is fixed and should stay unchanged, rather than something living that needs space to develop. With that in mind, the three reasons I would give are: maintaining the national identity that holds a community together, passing values between generations in ways that formal education cannot, and supporting authentic tourism that benefits local communities.",
    seg2: " National identity is the most fundamental. Culture is how a community understands itself over time — through festivals, language, food, ritual, and shared reference points. Tet is a useful example: it is not just a public holiday. It carries values about family and renewal that are transmitted through participation, without anyone needing to explain them.",
    seg3: " The transmission of values is related but distinct. The key point is that it happens through doing, not instruction. Young people who genuinely participate in traditional practices — who learn a craft, who celebrate a festival as a real participant — absorb something that a classroom lesson simply cannot convey.",
    seg4: " Tourism is the most practical argument, and it is real. Authentic cultural heritage draws visitors and creates economic reasons to keep traditions alive. The key word is 'authentic' — tourism that strips out the living community often ends up destroying what it was trying to protect.",
    seg5: " The goal should be keeping culture alive and genuinely relevant. A living culture is very different from one that is simply preserved on display, and how you approach this matters enormously.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp nhiều, giải thích ngắn, không có ví dụ cụ thể.",
    note_c1: "C1 — Điểm cao vì: phản biện 'preservation' framing, từ vựng phong phú ('transmitted', 'ritual', 'participant'), giải thích values transmission theo 'doing not instruction'."
  },
  6: {
    seg1: "A gap year before university can be genuinely transformative, and when it works well it delivers three things that the normal educational path does not: practical life skills, clarity about what you actually want from your studies, and recovery from the fatigue that builds up after years of continuous formal education.",
    seg2: " Life skills is the most reliable outcome, because circumstances force it. When you are out in the world without a timetable and without the support structures you are used to, you develop practical competence quickly — managing money, making decisions independently, dealing with problems when there is no one else to turn to. A friend spent her gap year on a community project in a rural area, and by the time she started her degree she was handling situations on her own that she had previously always needed support with.",
    seg3: " Clarity is less guaranteed but perhaps more valuable in the long run. She also started university knowing exactly what she wanted to study and, crucially, why. That sense of purpose made a real difference to how engaged she was — more focused, more able to connect what she was learning to something that actually mattered.",
    seg4: " And recovery — after years of being told what to study, when, and how to show you have learned it, a year of genuine self-direction is not wasted time. It is an opportunity to reconnect with your own curiosity, which formal education can gradually wear down.",
    seg5: " I would encourage it, but with a clear-eyed view. The gap year does not do the work by itself. You do. It simply puts you in a different environment in which to do it.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích rất ngắn, không có ví dụ cụ thể.",
    note_c1: "C1 — Điểm cao vì: ví dụ người bạn cụ thể, từ vựng phong phú ('transformative', 'competence', 'clarity'), câu kết ngắn và đáng nhớ."
  },
  7: {
    seg1: "Immigration is broadly positive for receiving countries, and the case rests on three things: filling genuine gaps in the labor market, enriching culture in ways that build over time, and making an economic contribution that is more significant than people often realise.",
    seg2: " On labor market gaps, the mechanism is straightforward. In healthcare, agriculture, construction, and hospitality, many economies face shortages that their domestic workforce is not filling. Immigrants take on roles that would otherwise go unfilled, keeping essential services running. This is not a marginal benefit — it is a structural contribution.",
    seg3: " Cultural enrichment is harder to measure but clearly visible over time. The food, music, ideas, and new approaches to problems that migration brings have historically been a source of creativity and innovation. Cities that have been most open to immigration tend to be the most dynamic and interesting.",
    seg4: " And economically, the evidence from most well-studied countries shows a positive net contribution over the medium and long term. Immigrants generally pay taxes, start businesses, and draw on public services less in their early years. The idea that immigration is primarily a financial burden is not well supported by the evidence.",
    seg5: " The real challenges — integration, housing pressure — are genuine and need proper investment. But they are manageable problems, not arguments against immigration itself.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích ngắn, không có dẫn chứng cụ thể.",
    note_c1: "C1 — Điểm cao vì: từ vựng phong phú ('structural', 'mechanism', 'dynamic'), phân tích labour gap theo mechanism, câu kết tích cực."
  }
};

// ==========================================
// BOTH SETS BUNDLED TOGETHER
// ==========================================

export const TOPIC_SETS: TopicSet[] = [
  {
    id: "set2",
    name: "Bộ đề: Giáo dục & Xã hội",
    description: "Khám phá các khía cạnh về du học, giáo dục đại học, vai trò của người thầy, bình đẳng giới và sự đa dạng văn hóa xã hội.",
    topics: TOPICS_SET2,
    answers_b1: ANSWERS_B1_SET2,
    answers_b2: ANSWERS_B2_SET2,
    answers_c1: ANSWERS_C1_SET2
  }
];

// Fallbacks for backwards compatibility if needed
export const TOPICS = TOPICS_SET2;
export const ANSWERS_B1 = ANSWERS_B1_SET2;
export const ANSWERS_B2 = ANSWERS_B2_SET2;
export const ANSWERS_C1 = ANSWERS_C1_SET2;

export const FRAMEWORK: FrameworkStep[] = [
  {
    num: "T",
    name: "Topic statement",
    tag: "State position + outline 3 points",
    purpose: "Mở đầu bằng một câu nêu rõ lập trường và giới thiệu luôn cả 3 ý từ sơ đồ tư duy. Không cần câu văn hoa — chỉ cần nói thẳng bạn nghĩ gì và bài nói sẽ đi theo 3 hướng nào.",
    phrases: [
      "Honestly, I think… and there are three reasons: …, …, and …",
      "Yeah, for me it comes down to three things: …, …, and …",
      "I'd say… — and the case for that covers …, …, and …",
      "I think… and it shows up in three ways: …, …, and …"
    ],
    key: "seg1",
    color: "bg-blue-50/70 border-blue-100 hover:bg-blue-100/50",
    textColor: "text-blue-800 dark:text-blue-700",
    borderColor: "border-blue-300",
    badgeBg: "bg-blue-100 text-blue-800"
  },
  {
    num: "P1",
    name: "Point 1",
    tag: "Develop first mind map idea",
    purpose: "Phát triển đầy đủ ý thứ nhất từ sơ đồ tư duy. Không chỉ nhắc lại — hãy giải thích, đưa ví dụ cụ thể, và nói rõ tại sao ý này quan trọng.",
    phrases: [
      "The first thing — … — is probably the most …",
      "Starting with …: …",
      "On the … side: …",
      "Take … first. …",
      "… is the most immediate one, actually. …"
    ],
    key: "seg2",
    color: "bg-lime-50/70 border-lime-100 hover:bg-lime-100/50",
    textColor: "text-lime-800 dark:text-lime-700",
    borderColor: "border-lime-300",
    badgeBg: "bg-lime-100 text-lime-800"
  },
  {
    num: "P2",
    name: "Point 2",
    tag: "Develop second mind map idea",
    purpose: "Phát triển đầy đủ ý thứ hai. Dùng connector để chuyển ý tự nhiên. Mỗi ý nên có giải thích hoặc ví dụ riêng — không dùng lại ví dụ từ P1.",
    phrases: [
      "And then there's …, which I think is equally important.",
      "The … piece is where it gets interesting.",
      "… is the second reason, and it's …",
      "Moving on to …: …",
      "Then … — and this one's …"
    ],
    key: "seg3",
    color: "bg-amber-50/70 border-amber-100 hover:bg-amber-100/50",
    textColor: "text-amber-800 dark:text-amber-700",
    borderColor: "border-amber-300",
    badgeBg: "bg-amber-100 text-amber-800"
  },
  {
    num: "P3",
    name: "Point 3",
    tag: "Develop third mind map idea",
    purpose: "Phát triển đầy đủ ý thứ ba. Đây thường là ý ít rõ ràng nhất — hãy giải thích rõ tại sao nó quan trọng không kém hai ý trên.",
    phrases: [
      "And finally, …",
      "The third thing — and maybe the most overlooked — is …",
      "… rounds it out.",
      "Last but not least, …",
      "And … completes the picture because …"
    ],
    key: "seg4",
    color: "bg-purple-50/70 border-purple-100 hover:bg-purple-100/50",
    textColor: "text-purple-800 dark:text-purple-700",
    borderColor: "border-purple-300",
    badgeBg: "bg-purple-100 text-purple-800"
  },
  {
    num: "C",
    name: "Conclusion",
    tag: "Wrap up with your personal view",
    purpose: "Kết thúc ngắn gọn bằng quan điểm cá nhân. Không cần tóm tắt lại cả 3 ý — chỉ cần một câu kết tự nhiên để bài nói nghe hoàn chỉnh.",
    phrases: [
      "So yeah, for me …",
      "So overall, I'd say …",
      "At the end of the day, …",
      "So personally, …",
      "I guess the bottom line is …"
    ],
    key: "seg5",
    color: "bg-orange-50/70 border-orange-100 hover:bg-orange-100/50",
    textColor: "text-orange-800 dark:text-orange-700",
    borderColor: "border-orange-300",
    badgeBg: "bg-orange-100 text-orange-800"
  }
];
