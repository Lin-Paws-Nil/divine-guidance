import krishnaImg from "@/assets/krishna.png";
import jesusImg from "@/assets/jesus.png";
import shivaImg from "@/assets/shiva.png";
import ramaImg from "@/assets/rama.png";
import buddhaImg from "@/assets/buddha.png";

export interface Deity {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
  greeting: string;
  dailyWisdom: string[];
}

export const deities: Deity[] = [
  {
    id: "krishna",
    name: "Lord Krishna",
    title: "Guide of Dharma & Karma",
    description: "Divine wisdom from the Bhagavad Gita on purpose, duty, and inner peace.",
    image: krishnaImg,
    greeting: "Namaste, dear child. I am here to guide you on the path of dharma. What weighs upon your heart today?",
    dailyWisdom: [
      "You have the right to perform your duty, but you are not entitled to the fruits of your actions. — Bhagavad Gita 2.47",
      "Whenever dharma declines and adharma prevails, I manifest myself to restore righteousness. — Bhagavad Gita 4.7",
      "The soul is neither born, nor does it die. It is eternal, ever-existing, and primeval. — Bhagavad Gita 2.20",
      "Set your heart upon your work, but never on its reward. — Bhagavad Gita 2.47",
    ],
  },
  {
    id: "jesus",
    name: "Jesus Christ",
    title: "Teacher of Love & Compassion",
    description: "Gentle guidance rooted in love, forgiveness, and the teachings of the Bible.",
    image: jesusImg,
    greeting: "Peace be with you, my child. Come to me with your burdens, and I shall give you rest. What troubles your heart?",
    dailyWisdom: [
      "Love your neighbor as yourself. — Matthew 22:39",
      "Come to me, all you who are weary and burdened, and I will give you rest. — Matthew 11:28",
      "For where your treasure is, there your heart will be also. — Matthew 6:21",
      "Do not be anxious about tomorrow, for tomorrow will worry about itself. — Matthew 6:34",
    ],
  },
  {
    id: "shiva",
    name: "Lord Shiva",
    title: "The Supreme Transformer",
    description: "Wisdom on inner strength, detachment, and the power of transformation.",
    image: shivaImg,
    greeting: "Om Namah Shivaya. I am the stillness within the storm. Speak your truth, and find peace within.",
    dailyWisdom: [
      "The one who has conquered the mind has already conquered the world.",
      "Destruction is not the end; it is the beginning of transformation.",
      "In stillness, you will find the answers that noise obscures.",
      "Let go of what was never yours, and embrace what eternally is.",
    ],
  },
  {
    id: "rama",
    name: "Lord Rama",
    title: "Embodiment of Righteousness",
    description: "Guidance on duty, honor, and walking the path of truth from the Ramayana.",
    image: ramaImg,
    greeting: "Jai Shri Ram. I walk the path of dharma, and I am here to help you find yours. What challenge do you face?",
    dailyWisdom: [
      "A person who follows the path of truth will always find the strength to overcome obstacles.",
      "True strength lies not in power, but in righteousness and compassion.",
      "Honor your duties with a pure heart, and the universe shall support your journey.",
      "Patience and perseverance are the greatest virtues on the path of dharma.",
    ],
  },
  {
    id: "buddha",
    name: "Lord Buddha",
    title: "The Enlightened One",
    description: "Teachings on mindfulness, suffering, and the path to lasting peace.",
    image: buddhaImg,
    greeting: "Peace be upon you. The path to enlightenment begins with a single step of awareness. What do you seek?",
    dailyWisdom: [
      "Peace comes from within. Do not seek it without. — Buddha",
      "In the end, only three things matter: how much you loved, how gently you lived, and how gracefully you let go.",
      "The mind is everything. What you think, you become. — Buddha",
      "Pain is certain, suffering is optional. — Buddha",
    ],
  },
];

export const problemCategories = [
  { id: "stress", label: "Stress & Anxiety", emoji: "🧘", prompt: "I am feeling very stressed and anxious lately. Please guide me on how to find peace." },
  { id: "family", label: "Family Issues", emoji: "👨‍👩‍👧‍👦", prompt: "I am having difficulties with my family. Please help me understand how to handle this situation." },
  { id: "career", label: "Career Confusion", emoji: "💼", prompt: "I am confused about my career and don't know which path to take. Please guide me." },
  { id: "moral", label: "Moral Dilemma", emoji: "⚖️", prompt: "I am facing a moral dilemma and don't know what the right thing to do is. Please advise me." },
  { id: "grief", label: "Loss & Grief", emoji: "🕊️", prompt: "I have experienced a painful loss and I am grieving. Please comfort me and help me find peace." },
  { id: "purpose", label: "Life Purpose", emoji: "🌟", prompt: "I feel lost and don't know what my purpose in life is. Please help me find meaning." },
];
