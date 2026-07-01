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
    seg1: "To be honest, I think students should definitely be encouraged to study abroad. Off the top of my head, there are three main reasons for this: it really builds your independence, it lets you experience a completely new culture first-hand, and of course, your language skills will improve leaps and bounds because you're using it every single day.",
    seg2: " Take independence, for example. Living on your own in a foreign country forces you to grow up fast. A good friend of mine actually studied in the Netherlands, and when she returned, she was just incredibly self-reliant. She could handle everything from budget planning to unexpected crises without running to her parents. That kind of maturity doesn't come from a textbook.",
    seg3: " Also, cultural immersion is huge—it opens your mind to different ways of living and thinking. When you live inside a different set of social norms, you notice things about your own background that you had always taken for granted. That shift in perspective is something you cannot get from books alone.",
    seg4: " And as for the language, when you're surrounded by native speakers, you start thinking in that language rather than translating in your head. That happens through real, active use in daily life, not through doing dry grammar exercises in a classroom.",
    seg5: " So yeah, I'd say it's absolutely worth every penny if you get the chance. The overall personal growth is worth considerably more than the tuition cost.",
    note: "B2",
    note_b1: "So với B1: B2 dùng từ vựng tự nhiên, lưu loát, sử dụng các cấu trúc nói phổ biến và kể một câu chuyện cá nhân làm ví dụ.",
    note_c1: "So với C1: C1 phân tích sâu sắc hơn ở khía cạnh nhận thức tự lập (existential self-reliance) và cơ chế chuyển đổi tư duy ngôn ngữ."
  },
  1: {
    seg1: "To be fair, I still believe a university degree is a massive asset for success in life. From where I stand, it mainly comes down to three things: giving you broader career options, developing your critical thinking skills, and helping you build a solid professional network.",
    seg2: " On the career front, many top jobs still require a degree as a basic entry level. Without that piece of paper, you're pretty much locked out of high-paying industries like finance, law, or engineering. Having a degree simply makes the early stages of your career search much smoother.",
    seg3: " Also, university pushes you to analyze things from different angles, which makes you a much sharper problem solver. It's not just about memorizing facts; it's about learning how to evaluate information carefully and build clear, logical arguments.",
    seg4: " But perhaps the biggest secret is the network. The friends and lecturers you meet in those four years can open doors for you down the line in ways you can't even imagine. These relationships tend to last because you form them during a highly formative period of your life.",
    seg5: " So while a degree isn't the only way to succeed, it definitely gives you a huge head start. It's a genuinely worthwhile investment for most young people.",
    note: "B2",
    note_b1: "So với B1: B2 dùng ngữ pháp chuẩn xác, cấu trúc đa dạng, giải thích mạch lạc cơ chế hoạt động của 'bằng cấp' và 'mạng lưới quan hệ'.",
    note_c1: "So với C1: C1 sử dụng từ vựng ở mức độ học thuật vượt trội (credentialing filter, screening mechanism) và phân tích sâu về tư duy phản biện hệ thống."
  },
  2: {
    seg1: "If you ask me, teachers definitely play the most crucial role in a child's education. I'd say this happens in three main ways: they inspire a genuine love for learning, they help build your character, and they provide the kind of personal guidance that no computer can ever give.",
    seg2: " Firstly, an enthusiastic teacher can make a boring subject come alive. I remember my high school history teacher—she was so passionate that she made us actually look forward to every single class. That's something you just can't get from reading a textbook or watching a video.",
    seg3: " Secondly, teachers teach you how to be a decent human being—things like honesty, patience, and working hard as a team. Character development happens in subtle ways, through how a teacher treats everyone fairly and handles mistakes in class.",
    seg4: " Lastly, they notice when you're struggling and give you a timely push or word of advice. That requires a real, ongoing human relationship and deep empathy, which is something that even the most advanced AI or educational app cannot replicate.",
    seg5: " So even with all the online learning tools we have today, a great teacher is still irreplaceable. Content is easy to find, but inspiration is rare.",
    note: "B2",
    note_b1: "So với B1: B2 diễn đạt cực kỳ trôi chảy, sử dụng các cụm từ đệm nói tự nhiên, có ví dụ cá nhân sinh động về giáo viên lịch sử.",
    note_c1: "So với C1: C1 phân tích sâu hơn về mặt nhận thức của việc khơi gợi trí tò mò (igniting intellectual curiosity) và cá nhân hóa lộ trình phát triển tâm sinh lý học sinh."
  },
  3: {
    seg1: "Honestly, I'm a big believer in volunteering, and I think every young person should give it a try. For me, there are three main benefits: it makes a real difference in the community, it helps you develop genuine empathy, and it's a great way to gain practical work experience.",
    seg2: " On the community side, when you volunteer, you see the immediate impact of your help—like tutoring kids from low-income families or cleaning up local parks. It feels incredibly rewarding to know you're making your own neighborhood a better place.",
    seg3: " But what really surprised me when I volunteered was how much it changed my perspective. Actually working alongside people who are facing tough times makes you much more compassionate and appreciative of what you have, rather than just reading about it in books.",
    seg4: " Plus, you learn essential skills like teamwork, communication, and managing tasks under limited resources, which look amazing on a resume and are super useful for any future job you might apply for.",
    seg5: " So, it's really a win-win situation. I wouldn't make it compulsory, though, because volunteering works best when it comes from a genuine desire to help.",
    note: "B2",
    note_b1: "So với B1: B2 có cấu trúc bài nói chặt chẽ, sử dụng lối diễn đạt tự nhiên (win-win situation, resume, change perspective) và thể hiện tư duy đa chiều.",
    note_c1: "So với C1: C1 sử dụng hệ từ vựng ở tầm cao (transformative endeavor, marginalized backgrounds) và lập luận mang tính triết học về sự cưỡng bách tình nguyện."
  },
  4: {
    seg1: "I strongly believe we need more women in leadership positions, and it really boils down to three key points: they bring fresh and diverse perspectives to the table, it is a matter of basic fairness and equal opportunity, and it provides amazing role models for young girls.",
    seg2: " Firstly, when you have a mixed leadership team, you make better decisions because different viewpoints are considered. It's been proven that diverse teams are much better at solving complex problems because they avoid having blind spots that a single-gender team might have.",
    seg3: " Secondly, women are just as qualified and capable as men, so they deserve an equal shot at the top jobs. It's just basic fair play and equal opportunity. The structural barriers like bias in promotions need to be actively broken down.",
    seg4: " Finally, the role model effect is incredibly powerful. When a young girl grows up seeing women in real positions of authority, her belief in what she can achieve completely expands. That positive influence builds across generations.",
    seg5: " So, breaking that glass ceiling isn't just good for women—it's essential for a progressive society. Organizations that support this build stronger, more effective teams.",
    note: "B2",
    note_b1: "So với B1: B2 sử dụng các thuật ngữ xã hội chính xác (glass ceiling, role model effect, structural barriers), lập luận logic thuyết phục.",
    note_c1: "So với C1: C1 phân tích sâu sắc hơn ở khía cạnh nhóm tư duy đồng điệu (groupthink avoidance) và cơ chế nâng tầm giá trị doanh nghiệp."
  },
  5: {
    seg1: "In my opinion, keeping our traditional culture alive in this modern world is absolutely essential. I think it's important for three main reasons: it helps us hold on to our national identity, it passes down core values to the next generation, and it boosts tourism which really helps local economies.",
    seg2: " First of all, in a globalized world where everything is starting to look the same, our unique traditions—like Tet, folk music, or traditional clothing—are what make us who we are. They give us a vital sense of belonging and community.",
    seg3: " Secondly, culture is how we teach young people about respect, family bonds, and community spirit. Participating in local festivals and customs teaches these values much better than any formal school lesson could ever do.",
    seg4: " Lastly, travelers don't fly across the world just to see modern skyscrapers; they want to experience authentic local traditions and food. This brings jobs and income directly to local craftsmen and communities, giving them an incentive to keep traditions alive.",
    seg5: " So, traditional culture isn't just about the past—it's a vital asset for our future. The goal should be keeping it genuinely alive, not just on display in a museum.",
    note: "B2",
    note_b1: "So với B1: B2 có cấu trúc rõ ràng, sử dụng các lối diễn đạt hình ảnh (national identity, skyscrapers, sense of belonging), ngữ pháp chuẩn mực.",
    note_c1: "So với C1: C1 phân tích triết lý hơn về tính động của văn hóa và cơ chế truyền tải giá trị thông qua trải nghiệm thực tế."
  },
  6: {
    seg1: "Personally, I think taking a gap year before university is a brilliant idea, and it can benefit young people in three major ways: it builds practical life skills, it gives you a lot of clarity about your academic goals, and it prevents academic burnout.",
    seg2: " First off, when you take a year off to travel, work, or volunteer, you are forced to manage your own money, make independent decisions, and solve real-world problems. That builds a massive amount of self-confidence and practical competence before you step foot on campus.",
    seg3: " Secondly, so many students choose the wrong major because they feel rushed by societal pressure. A gap year gives you the time and space to explore your interests, so when you do start university, you know exactly what you want to study and, more importantly, why.",
    seg4: " Finally, after twelve years of non-stop studying, many teenagers are just completely exhausted and lack drive. A year of self-directed time is the perfect psychological reset to recharge your batteries and find your organic motivation again.",
    seg5: " So as long as you have a solid, purposeful plan, a gap year is highly rewarding. It's not a waste of time—it's an investment in your personal development.",
    note: "B2",
    note_b1: "So với B1: B2 sử dụng từ vựng tự nhiên mang tính khẩu ngữ cao (recharge your batteries, psychological reset, organic motivation), dẫn chứng thực tế thuyết phục.",
    note_c1: "So với C1: C1 sử dụng hệ từ vựng học thuật đỉnh cao (pragmatic life competencies, student attrition, cognitive fatigue) và lập luận phản biện sắc sảo."
  },
  7: {
    seg1: "If you ask me, immigration generally brings far more benefits than drawbacks to a host country. For me, this rests on three clear points: it fills crucial labor shortages, it enriches the local culture, and it makes a major contribution to the economy.",
    seg2: " On the labor front, many developed nations have aging populations and face severe shortages in key sectors like healthcare, agriculture, and construction. Immigrants step in to fill these vital roles, keeping essential public services running smoothly.",
    seg3: " Secondly, immigration brings incredible cultural diversity. Think of the food, music, festivals, and new ideas that immigrants introduce—it makes cities much more vibrant, tolerant, and interesting places to live and work.",
    seg4: " Finally, immigrants are highly entrepreneurial. They start businesses, pay taxes, and drive innovation. While there are certainly challenges with integration and housing pressure, I believe they can be solved with proactive government policies.",
    seg5: " So on balance, immigration is a powerful force for national growth. The challenges are real, but they are manageable problems that shouldn't close the doors.",
    note: "B2",
    note_b1: "So với B1: B2 diễn đạt mạch lạc, sử dụng các thuật ngữ kinh tế - xã hội chính xác (aging populations, labor shortages, entrepreneurial spirit, on balance).",
    note_c1: "So với C1: C1 phân tích sâu sắc dưới góc độ kinh tế vĩ mô (structural labor deficits, macroeconomic dynamism) và phản biện luồng thông tin định kiến."
  }
};

export const ANSWERS_C1_SET2: Record<number, AnswerSet> = {
  0: {
    seg1: "You know, studying abroad is one of those profound, life-altering experiences that fundamentally reshapes who you are. From my perspective, its value boils down to three core pillars: fostering an unprecedented level of cognitive independence, offering a depth of cultural immersion that you simply can't replicate, and accelerating language acquisition to a near-native level.",
    seg2: " When we talk about independence, it's not just about cooking or paying bills on time; it's what I'd call 'existential self-reliance.' A close friend of mine did her master's in the Netherlands, and when she came back, what struck me wasn't her academic credentials, but her complete comfort with ambiguity. She'd developed this incredible capacity to navigate unfamiliar systems and make high-stakes decisions entirely on her own. That came from necessity, not from a syllabus.",
    seg3: " Moreover, true cultural immersion acts as a mirror; it forces you to confront your own unconscious biases and realize that what you've always considered 'normal' is actually just cultural conditioning. Living inside a different set of assumptions—different social norms, professional expectations, ways of relating to people—broadens your worldview in a way no lecture can.",
    seg4: " And linguistically, the magic of absolute immersion is that it triggers a cognitive shift—at some point, you stop translating from Vietnamese in your head and actually start dreaming and thinking in English. That is a completely different cognitive experience that rewires your brain.",
    seg5: " So ultimately, while it's a massive financial investment, the return in terms of personal growth and intellectual adaptability is truly immeasurable. It is one of the most reliable ways to expand your cognitive horizon.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp, giải thích rất ngắn, từ vựng thô sơ.",
    note_c1: "C1 — Điểm cao vì: cấu trúc câu phức kết hợp câu chẻ xuất sắc, kể chuyện cá nhân tinh tế, từ vựng học thuật đỉnh cao (cognitive independence, existential self-reliance, cultural conditioning)."
  },
  1: {
    seg1: "It's a highly debated topic nowadays, but in my view, a university degree remains a powerful catalyst for lifelong success. I'd frame its value around three key aspects: it serves as a crucial credentialing filter in the modern job market, it cultivates highly transferable intellectual frameworks, and it embeds you within a high-caliber professional ecosystem.",
    seg2: " Let's look at career entry first. In today's saturated job market, a degree functions as a vital screening mechanism. Whether we like it or not, without it, your resume is often automatically filtered out by recruitment algorithms before a human even sees it. It's a pragmatic filter that manages friction early in your career.",
    seg3: " But far more important is the cognitive development. Higher education doesn't just teach you facts; it trains you in critical thinking—teaching you how to synthesize complex data, challenge assumptions, and construct robust arguments. These are highly versatile, transferable frameworks that you can carry into any industry.",
    seg4: " And finally, you cannot overlook the peer group effect. Surrounding yourself with ambitious, like-minded individuals and mentors during those formative, demanding years creates an invaluable source of social capital that shapes your professional path for decades.",
    seg5: " So while alternative career paths are emerging and 'essential' might overstate it, the holistic development and systemic advantages of a university education are still incredibly hard to match.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: giải thích phẳng, lỗi ngữ pháp danh từ đếm được liên tục.",
    note_c1: "C1 — Điểm cao vì: lập luận biện chứng phản biện từ khóa 'essential', từ vựng cực kỳ học thuật (catalyst, credentialing filter, screening mechanism, social capital)."
  },
  2: {
    seg1: "Well, in this digital age where information is virtually free, the role of a teacher has actually become more critical than ever. In my eyes, teachers are the absolute cornerstone of education because they ignite intellectual curiosity, serve as architects of character development, and offer highly customized human mentorship that technology simply cannot replicate.",
    seg2: " First of all, think about inspiration. A truly exceptional teacher doesn't just transmit content; they make you fall in love with the subject. They possess this almost contagious enthusiasm that can completely alter a student's academic trajectory. I mean, we've all had that one teacher who changed how we saw our own potential, and that attitude lasts well beyond the classroom.",
    seg3: " Furthermore, character-building is a quiet, ongoing process. Teachers model core values like integrity, resilience, and empathy through their daily interactions. They show you how to handle failure constructively, teach you persistence, and model fair play. You cannot write this human influence into a computer curriculum.",
    seg4: " And most importantly, they provide bespoke guidance. They read between the lines, recognize when a student is privately struggling, and offer emotional support and direction tailored specifically to that individual's psyche. That requires a deep, ongoing human relationship, not a machine algorithm.",
    seg5: " At the end of the day, Google can give you all the answers, but only a teacher can help you ask the right questions. Content is everywhere, but inspiration and mentorship remain rare human skills.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp lặp, diễn đạt thô sơ, không phát triển ý.",
    note_c1: "C1 — Điểm cao vì: ví dụ trải nghiệm sinh động, sử dụng ẩn dụ sâu sắc (cornerstone, architects), từ vựng phong phú (contagious enthusiasm, bespoke guidance)."
  },
  3: {
    seg1: "To be completely frank, volunteering is one of the most transformative endeavors a young person can embark on. I believe its profound value lies in three main dimensions: delivering direct, tangible social impact, cultivating deep-seated empathy through firsthand exposure, and acquiring highly transferable professional competencies.",
    seg2: " Take social impact first. When you volunteer for grassroots projects—say, working with migrant workers or supporting local orphanages—you're not just reading about systemic issues; you're actively helping to solve them. It's a powerful, hands-on antidote to the passivity of social media activism.",
    seg3: " But the internal shift is even more profound. Empathy isn't something you can learn from a lecture; it's forged through human connection. When you work shoulder-to-shoulder with people from marginalized backgrounds, you start to see them as individuals with unique stories, rather than abstract statistics. This broadens your worldview immensely and creates lasting empathy.",
    seg4: " On top of that, the practical skills are highly transferable—managing scarce resources, navigating complex team dynamics, and communicating under real pressure. Honestly, these real-world competencies often carry much more weight in the professional sphere than a standard corporate internship.",
    seg5: " I would definitely argue against making it compulsory, though. There is something self-defeating about forced generosity—it tends to produce resistance rather than genuine engagement. The real value comes from the conscious choice to show up.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: giải thích rất phẳng, lỗi ngữ pháp danh từ số nhiều và mạo từ.",
    note_c1: "C1 — Điểm cao vì: sử dụng các thuật ngữ xã hội cao cấp (transformative endeavor, marginalized backgrounds, self-defeating), lập luận phản biện xuất sắc về chính sách tình nguyện bắt buộc."
  },
  4: {
    seg1: "I am absolute in my conviction that driving gender parity in leadership is one of the most critical imperatives of modern organizations. The business and societal case for this rests on three robust arguments: the mitigation of cognitive blind spots through diverse perspectives, the fundamental ethical demand for equal opportunity, and the powerful generational multiplier effect of visible role models.",
    seg2: " Let's look at the decision-making process first. When executive boards are monolithic, they inevitably suffer from groupthink. Incorporating women into leadership introduces diverse lived experiences, which directly translates into more robust risk assessment and creative problem-solving. This isn't just about political correctness; it's a hard-nosed business strategy.",
    seg3: " On the ethical front, we must dismantle the systemic barriers—such as unconscious bias and exclusionary informal networks—that keep highly qualified women from ascending. Talent is distributed equally, but opportunity is not. A progressive organization must guarantee a genuinely level playing field.",
    seg4: " And perhaps most exciting is the generational multiplier effect. When young women witness female leaders operating at the highest levels, it completely redefines their internal sense of what is possible. It shatters the invisible psychological barriers that hold them back, expanding their ambition quietly but powerfully.",
    seg5: " So ultimately, elevating women to leadership is not a soft favor or a box-ticking exercise—it is a vital step toward organizational and societal excellence. The talent is there; our systems just need to catch up.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lặp cấu trúc, lỗi ngữ pháp cơ bản, thiếu lập luận khoa học.",
    note_c1: "C1 — Điểm cao vì: từ vựng lãnh đạo học thuật xuất sắc (gender parity, monolithic, groupthink, multiplier effect), tư duy lập luận phản biện sắc sảo, đanh thép."
  },
  5: {
    seg1: "When we talk about cultural preservation, we have to recognize that culture isn't a static museum piece; it's a dynamic, living system that connects our past to our future. I believe safeguarding our cultural heritage is absolutely vital for three fundamental reasons: it anchors our collective national identity against the homogenizing forces of globalization, it acts as a non-formal vessel for transmitting core social values, and it serves as an engine for sustainable, community-based tourism.",
    seg2: " First, consider the identity anchor. In an era where global media is blurring local distinctiveness, our unique traditions—be it the ancestral rituals of Tet or traditional craftsmanship—provide us with a vital sense of continuity and belonging. It answers the fundamental human question of 'who we are' and keeps us grounded.",
    seg3: " Furthermore, values transmission is far more effective when it's experiential rather than instructional. When young people actively participate in communal traditions, they instinctively absorb values like filial piety, resilience, and community solidarity. They feel the connection through active participation rather than just hearing about it in a classroom.",
    seg4: " And finally, from an economic standpoint, authentic cultural heritage is an invaluable resource. Modern travelers are increasingly seeking genuine cultural immersion rather than standardized tourist traps. Preserving these traditions empowers local communities, allowing them to monetize their heritage on their own terms without losing their soul.",
    seg5: " So, preservation is not about resisting progress—it's about progress with a soul. A living culture is very different from one that is simply preserved on display, and how we approach this matters enormously.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: lỗi ngữ pháp số nhiều dày đặc, lặp từ, lối hành văn Vietlish.",
    note_c1: "C1 — Điểm cao vì: phản biện trực diện khái niệm 'preservation', sử dụng các thuật ngữ nhân học xuất sắc (homogenizing forces, filial piety, experiential rather than instructional)."
  },
  6: {
    seg1: "A gap year, when structured purposefully, can be an incredibly transformative interlude between high school and higher education. I believe its primary benefits lie in three key areas: accelerating the acquisition of pragmatic life competencies, fostering critical self-reflection and academic clarity, and mitigating the compounding cognitive fatigue of continuous formal schooling.",
    seg2: " To begin with, think about pragmatic competencies. The traditional academic conveyor belt shields students from real-world friction. Stepping off this belt—whether to work a retail job, travel solo, or volunteer in a remote community—forces an immediate developmental leap. You're suddenly responsible for budgeting, navigating unfamiliar bureaucracies, and managing your own time. This builds a robust sense of agency.",
    seg3: " Secondly, a gap year cultivates much-needed clarity. A major issue in higher education is the alarming rate of student attrition, largely driven by students choosing majors under societal pressure rather than genuine interest. A year of exploration allows students to discover their actual affinities, so they arrive at university with a clear sense of purpose, resulting in far higher engagement.",
    seg4: " Lastly, we cannot ignore academic burnout. After a decade of high-stakes, rote-learning secondary education, students are often intellectually depleted. A self-directed gap year acts as a psychological reset, allowing them to reconnect with their organic curiosity and love for learning. It prevents them from starting university already exhausted.",
    seg5: " I would encourage it, but with a clear-eyed view. The gap year doesn't do the work by itself—you do. It simply puts you in a different environment in which to do it. It's not a year off; it's a year on, but on your own terms.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: thiếu từ vựng, giải thích rất ngắn, sai lỗi ngữ pháp 'taking gap year' thiếu mạo từ.",
    note_c1: "C1 — Điểm cao vì: cấu trúc phức tạp, từ vựng học thuật đỉnh cao (transformative interlude, academic conveyor belt, student attrition, cognitive fatigue), câu kết vô cùng sâu sắc."
  },
  7: {
    seg1: "The discourse around immigration is often highly charged, but a balanced analysis reveals that immigration is a powerful catalyst for national vitality. I contend that the net benefits are substantial, driven by three core mechanisms: addressing critical structural labor deficits, fostering cultural and creative cross-pollination, and driving long-term macroeconomic dynamism.",
    seg2: " First, let's look at structural labor deficits. Many post-industrial economies are facing demographic time bombs—specifically, rapidly aging populations and declining birth rates. Immigration provides a vital demographic infusion, filling crucial talent gaps across the entire spectrum, from high-tech research and development to frontline healthcare and agricultural labor. Without this influx, essential services would face systemic collapse.",
    seg3: " Secondly, the cultural cross-pollination that migration brings is a historically proven engine of innovation. When diverse cultural frameworks, perspectives, and problem-solving methodologies collide in urban centers, it sparks a level of creative energy and tolerance that makes cities incredibly dynamic and interesting.",
    seg4: " And macroeconomically, the evidence is overwhelming. Immigrants are net contributors to the fiscal system; they possess a higher-than-average entrepreneurial drive, starting businesses at higher rates and generating employment. The idea that immigration is primarily a financial burden is simply not supported by the evidence.",
    seg5: " While public anxieties regarding integration and public infrastructure pressure are understandable and require proactive governance, they are essentially administrative challenges, not fundamental structural arguments against immigration. On the whole, open and well-managed immigration is what keeps a country competitive on the global stage.",
    note: "C1",
    note_b1: "B1 — Điểm thấp vì: giải thích ngắn, lỗi ngữ pháp lặp, từ vựng hạn chế.",
    note_c1: "C1 — Điểm cao vì: lập luận kinh tế vĩ mô sắc bén, từ vựng đỉnh cao (catalyst, structural labor deficits, cross-pollination, demographic time bombs, fiscal net contributors)."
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
