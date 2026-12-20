import {
  Wind, Gauge, CloudRain, CloudDrizzle, Flame, Moon, Activity, BatteryLow, Focus, Feather,
  Eye, Square, Hand, Sprout, ScanEye, NotebookPen, MonitorOff, MessageCircleHeart, HandHeart,
  Sun, Hourglass, ListChecks, Sparkles, Leaf, Flower2, Droplets, MoonStar, Sunrise, CloudSun,
} from 'lucide-react'

/* ---------------- Emotions ---------------- */
export const EMOTIONS = [
  { id: 'anxious', label: 'Anxious', hint: 'racing thoughts, tight chest', icon: Wind, tint: '#dcefff', tone: '#3d8fcf' },
  { id: 'stressed', label: 'Stressed', hint: 'too much pressure', icon: Gauge, tint: '#e6e3ff', tone: '#6f65c9' },
  { id: 'overwhelmed', label: 'Overwhelmed', hint: 'everything at once', icon: CloudRain, tint: '#e1f0fb', tone: '#4c86b5' },
  { id: 'sad', label: 'Sad', hint: 'heavy or low', icon: CloudDrizzle, tint: '#e4ecf8', tone: '#5a76a8' },
  { id: 'angry', label: 'Angry', hint: 'frustrated, heated', icon: Flame, tint: '#fdeaea', tone: '#c07272' },
  { id: 'lonely', label: 'Lonely', hint: 'disconnected', icon: Moon, tint: '#ece7fb', tone: '#7a6bbf' },
  { id: 'restless', label: 'Restless', hint: "can't settle", icon: Activity, tint: '#dff5ec', tone: '#3f9a7b' },
  { id: 'tired', label: 'Tired', hint: 'drained, foggy', icon: BatteryLow, tint: '#eef0f6', tone: '#6c7a92' },
  { id: 'unfocused', label: 'Unable to focus', hint: 'scattered attention', icon: Focus, tint: '#e2f3fb', tone: '#3b93b8' },
  { id: 'peace', label: 'Just need some peace', hint: 'a quiet moment', icon: Feather, tint: '#e4f7f1', tone: '#4b9f8a' },
]

/* ---------------- Activities (every launchable thing) ---------------- */
// kind: breathing | reset | steps | box | braindump | selftalk | meditation
export const ACTIVITIES = {
  breathing: { kind: 'breathing', title: 'Guided Breathing', short: 'A slow, glowing circle to breathe along with. No forcing — just follow comfortably.', duration: '30 sec +', icon: Wind },
  reset: { kind: 'reset', title: 'One-Minute Mental Reset', short: 'Sixty quiet seconds. Everything else fades away while you breathe.', duration: '1 min', icon: CloudSun },
  grounding: {
    kind: 'steps', title: '5-4-3-2-1 Grounding', short: 'Gently return to the present using your five senses.', duration: '3 min', icon: Eye,
    steps: [
      { title: 'Arrive here', text: "Let your feet rest on the floor. You don't need to do this perfectly — just notice." },
      { title: '5 things you can see', text: 'Look around slowly. A colour, a shadow, the edge of something. Name five.', input: 'Jot them down, if you like…' },
      { title: '4 things you can feel', text: 'The chair beneath you, fabric on your skin, air on your hands, your feet on the ground.', input: 'What do you feel?' },
      { title: '3 things you can hear', text: 'Distant traffic, a hum, your own breath. Let sounds come to you.', input: 'What do you hear?' },
      { title: '2 things you can smell', text: "Coffee, soap, fresh air — or simply notice the air itself. It's okay if it's subtle." },
      { title: '1 thing you can taste', text: 'Notice any taste in your mouth, or take a sip of water and notice that.' },
    ],
  },
  box: { kind: 'box', title: 'Box Breathing', short: 'Gentle inhale, comfortable pause, gentle exhale, pause. Skip pauses anytime.', duration: '2 min', icon: Square },
  pmr: {
    kind: 'steps', title: 'Progressive Muscle Relaxation', short: 'Softly tense, then release, one area at a time.', duration: '4 min', icon: Hand,
    steps: [
      { title: 'Settle in', text: 'Sit or lie comfortably. Tense each area only lightly — never to the point of pain. Skip anything that feels uncomfortable.' },
      { title: 'Hands', text: 'Make soft fists for about 5 seconds… then let them open and go loose. Notice the difference.', timer: 15 },
      { title: 'Arms', text: 'Gently bend your elbows and tighten your arms… then release and let them grow heavy.', timer: 15 },
      { title: 'Shoulders', text: 'Lift your shoulders toward your ears… hold a moment… and let them drop.', timer: 15 },
      { title: 'Face', text: 'Scrunch your face lightly… then soften your forehead, eyes and jaw.', timer: 15 },
      { title: 'Stomach', text: 'Gently tighten your stomach… then let it soften and rise naturally with your breath.', timer: 15 },
      { title: 'Legs & feet', text: 'Press your feet into the floor and tense your legs… then release all the way down.', timer: 15 },
      { title: 'Whole body', text: 'Notice your body as a whole. Heavier, warmer, softer. Stay as long as you like.' },
    ],
  },
  observation: {
    kind: 'steps', title: 'Mindful Observation', short: 'Rest your attention on one simple object, without judgment.', duration: '2 min', icon: ScanEye,
    steps: [
      { title: 'Choose an object', text: 'A cup, a plant, your hand, a pen. Anything nearby is perfect.' },
      { title: 'Colour & light', text: 'Notice its colours. Where does light touch it? Where are the shadows?' },
      { title: 'Shape & texture', text: 'Follow its edges with your eyes. Imagine how it would feel to touch.' },
      { title: 'Just look', text: "When your mind wanders — and it will — kindly bring it back. That's the whole practice.", timer: 60 },
    ],
  },
  bodyscan: {
    kind: 'steps', title: 'Body Scan', short: 'Slowly move your attention from your feet to the top of your head.', duration: '4 min', icon: Sprout,
    steps: [
      { title: 'Feet', text: 'Bring your attention to your feet. Warmth, coolness, pressure — just notice.', timer: 20 },
      { title: 'Legs', text: 'Let your attention travel up through your calves and knees to your thighs.', timer: 20 },
      { title: 'Hips & belly', text: 'Notice your hips resting. Let your belly be soft.', timer: 20 },
      { title: 'Chest & back', text: 'Feel your chest gently rise and fall on its own. No need to change anything.', timer: 20 },
      { title: 'Shoulders & arms', text: 'Let your shoulders melt down. Notice your arms, hands, fingertips.', timer: 20 },
      { title: 'Neck, face & head', text: 'Soften your jaw, your eyes, your forehead. Let your head feel supported.', timer: 20 },
      { title: 'Whole body', text: "Sense your whole body at once, breathing, here. You've given it a moment of care." },
    ],
  },
  braindump: { kind: 'braindump', title: 'Brain Dump', short: 'Empty your head onto the page. Keep it, or let it go.', duration: 'Any time', icon: NotebookPen },
  detox: {
    kind: 'steps', title: 'Digital Detox', short: 'A short, kind break from screens for your eyes and mind.', duration: '3 min', icon: MonitorOff,
    steps: [
      { title: 'Permission to pause', text: 'Nothing on this screen needs you for the next few minutes.' },
      { title: 'Look far away', text: 'Find a window or the farthest point in the room. Let your eyes relax into the distance.' },
      { title: 'Stretch gently', text: 'Roll your shoulders, stretch your arms, turn your neck slowly side to side.' },
      { title: 'Screen-free rest', text: "Set the device down. We'll keep time for you — come back when the circle is full.", timer: 120 },
      { title: 'Welcome back', text: 'Notice your eyes, your shoulders, your breath. A little lighter, perhaps.' },
    ],
  },
  selftalk: { kind: 'selftalk', title: 'Positive Self-Talk', short: 'Gentle words to say to yourself — or write your own.', duration: '2 min', icon: MessageCircleHeart },
  selfcompassion: {
    kind: 'steps', title: 'Self-Compassion Pause', short: 'Treat yourself the way you would treat a dear friend.', duration: '3 min', icon: HandHeart,
    steps: [
      { title: 'Notice', text: "Quietly say to yourself: “This is a hard moment.” That's all — just naming it." },
      { title: "You're not alone", text: 'Everyone feels this way sometimes. Struggle is part of being human, not a sign of failing.' },
      { title: 'A gentle touch', text: 'If it feels okay, rest a hand on your heart or your arm. Feel its warmth.', timer: 20 },
      { title: 'Kind words', text: 'What would you say to a friend who felt like you do right now?', input: 'Write those words for yourself…' },
      { title: 'Receive them', text: 'Read your words slowly. You deserve that same kindness.' },
    ],
  },
  reflection: {
    kind: 'steps', title: 'Positive Reflection', short: 'Soft prompts to notice what is still good, even on hard days.', duration: '4 min', icon: Sun,
    steps: [
      { title: 'One small thing', text: 'Something that went okay today, however small.', input: 'A warm drink, a message, a moment of quiet…' },
      { title: 'Grateful for', text: 'A person, place, or thing you are thankful for.', input: 'I am grateful for…' },
      { title: 'A strength', text: 'Something you did recently that took effort or courage.', input: 'I showed up when…' },
      { title: 'Looking forward', text: 'One gentle thing you can look forward to.', input: 'Soon, I will…' },
    ],
  },
  mindfulpause: {
    kind: 'steps', title: 'The Mindful Pause', short: 'Stop, breathe, observe, then choose — before reacting.', duration: '2 min', icon: Hourglass,
    steps: [
      { title: 'Stop', text: "Whatever you're doing, pause. You don't have to respond right now." },
      { title: 'Take a breath', text: 'Let a few slow, comfortable breaths come and go. Lengthen the exhale if it feels okay.', timer: 20 },
      { title: 'Observe', text: 'Where do you feel this in your body? Heat, tension, tightness? Just notice it without judging it.' },
      { title: 'Proceed', text: 'From this slightly calmer place, what would you like to do next?', input: 'My next kind step is…' },
    ],
  },
  simplify: {
    kind: 'steps', title: 'Simplify Your Thoughts', short: 'Untangle everything into one clear, small next step.', duration: '4 min', icon: ListChecks,
    steps: [
      { title: 'Empty it out', text: 'Write down everything that feels like too much. No order needed.', input: 'Everything on my mind…', big: true },
      { title: 'What can wait?', text: "Look back. Most of it doesn't need you today. Which things can wait?", input: 'These can wait…' },
      { title: 'One next step', text: 'Choose a single, small next step. Just one.', input: 'My one next step…' },
      { title: 'Let the rest rest', text: "That's enough for now. One step at a time is enough." },
    ],
  },
  'med-1': { kind: 'meditation', medId: 'm1', title: '1-Minute Mindfulness', short: 'A tiny pause to come back to the present moment.', duration: '1 min', icon: Sparkles },
  'med-3': { kind: 'meditation', medId: 'm3', title: 'Relaxation Meditation', short: 'Three minutes of slow, softening attention.', duration: '3 min', icon: Leaf },
  'med-5': { kind: 'meditation', medId: 'm5', title: 'Calming Meditation', short: 'Settle into stillness with gentle guidance.', duration: '5 min', icon: Flower2 },
  'med-sleep': { kind: 'meditation', medId: 'sleep', title: 'Sleep Preparation', short: 'Let the day go and drift toward rest.', duration: '10 min', icon: MoonStar },
}

export const RECOMMENDATIONS = {
  anxious: ['breathing', 'grounding', 'med-3'],
  stressed: ['breathing', 'pmr', 'med-1'],
  overwhelmed: ['reset', 'simplify', 'grounding'],
  sad: ['selfcompassion', 'reflection', 'med-5'],
  angry: ['breathing', 'mindfulpause', 'pmr'],
  lonely: ['selfcompassion', 'selftalk', 'reflection'],
  restless: ['box', 'bodyscan', 'observation'],
  tired: ['bodyscan', 'detox', 'med-sleep'],
  unfocused: ['observation', 'box', 'med-1'],
  peace: ['breathing', 'med-5', 'selftalk'],
}

export const LITTLE_THINGS = ['grounding', 'box', 'pmr', 'observation', 'bodyscan', 'braindump', 'detox', 'selftalk']

/* ---------------- Meditations ---------------- */
export const MEDITATIONS = [
  {
    id: 'm1', title: '1-Minute Mindfulness', minutes: 1, icon: Sparkles, blurb: 'A tiny pause between moments.',
    bg: 'linear-gradient(160deg,#cdeafd 0%,#eef7ff 60%,#ffffff 100%)', orb: '#8fd0f7',
    guide: ['Pause what you are doing.', 'Notice the breath, just as it is.', 'Feel where your body touches the ground.', 'Notice one sound around you.', 'Come back gently, a little more here.'],
  },
  {
    id: 'm3', title: '3-Minute Relaxation', minutes: 3, icon: Leaf, blurb: 'Soften your shoulders, your jaw, your thoughts.',
    bg: 'linear-gradient(160deg,#d6f3e8 0%,#e8f6fd 55%,#ffffff 100%)', orb: '#9edfc6',
    guide: ['Find a comfortable position.', 'Let your eyes close, or soften your gaze.', 'Unclench your jaw. Let your tongue rest.', 'Let your shoulders sink down.', 'Breathe at whatever pace feels natural.', 'With each exhale, let a little more go.', 'Rest here. There is nothing to do.', 'Slowly return, bringing this ease with you.'],
  },
  {
    id: 'm5', title: '5-Minute Meditation', minutes: 5, icon: Flower2, blurb: 'Settle into calm, steady stillness.',
    bg: 'linear-gradient(160deg,#e3ddfb 0%,#e6f2fd 55%,#ffffff 100%)', orb: '#b9b0f3',
    guide: ['Sit tall, but not stiff.', 'Notice your breath moving in and out.', 'Feel the air, cool as it enters, warm as it leaves.', 'Thoughts will come. Let them pass like clouds.', 'Gently return to the breath, again and again.', 'There is no right way to do this.', 'Notice the space between thoughts.', 'Rest in this quiet for a while.', 'Begin to notice the room around you.', 'When ready, open your eyes.'],
  },
  {
    id: 'm10', title: '10-Minute Deep Relaxation', minutes: 10, icon: Droplets, blurb: 'A longer, deeper unwinding of body and mind.',
    bg: 'linear-gradient(160deg,#bfe0fa 0%,#dcecfb 50%,#f4f9ff 100%)', orb: '#7fbfef',
    guide: ['Lie down or sit back comfortably.', 'Let the surface beneath you take your weight.', 'Notice your feet softening.', 'Your legs growing heavy and warm.', 'Your belly rising and falling on its own.', 'Your chest open and easy.', 'Your hands, loose and resting.', 'Your shoulders, far from your ears.', 'Your face smooth and calm.', 'Imagine a soft blue sky above you.', 'Each thought drifts by like a slow cloud.', 'You are safe to rest here.', 'Enjoy this stillness.', 'Gently wiggle your fingers and toes.', 'Return slowly, refreshed.'],
  },
  {
    id: 'sleep', title: 'Sleep Preparation', minutes: 10, icon: MoonStar, blurb: 'Let the day go and drift toward rest.',
    bg: 'linear-gradient(160deg,#9fb6e6 0%,#c7d3f3 45%,#e7e9fb 100%)', orb: '#c1b8f5',
    guide: ['Dim the lights if you can.', "The day is done. You've done enough.", 'Let your body sink into the bed.', 'Breathe slowly and easily.', 'Release your forehead, eyes and jaw.', 'Let your arms and legs grow heavy.', 'Imagine the night sky, soft and quiet.', "Whatever's unfinished can wait for morning.", 'Let each breath be a little slower.', 'Drift…', "Rest now. You're safe."],
  },
  {
    id: 'morning', title: 'Morning Mindfulness', minutes: 5, icon: Sunrise, blurb: 'Begin the day gently and with intention.',
    bg: 'linear-gradient(160deg,#ffe9d6 0%,#e4f2fd 55%,#ffffff 100%)', orb: '#ffd1a8',
    guide: ['Good morning. Take a moment before the day begins.', 'Stretch gently, as much as feels good.', 'Notice the first breaths of the day.', 'Feel your body waking up.', 'What would make today a little kinder?', 'Set one gentle intention.', 'Carry this calm with you.', 'Step into the day, one moment at a time.'],
  },
]

export const DURATION_OPTIONS = [1, 3, 5, 10, 15, 20]

/* ---------------- Affirmations ---------------- */
export const AFFIRMATIONS = [
  "You don't have to figure everything out right now.",
  "It's okay to take a break.",
  'One step at a time is enough.',
  'You are allowed to rest.',
  'This moment will pass.',
  'You are doing better than you think.',
  "You don't need to be perfect.",
  'Give yourself the same kindness you give others.',
  'Your feelings are valid, and they are temporary.',
  'Breathing slowly is a small act of courage.',
  'You have survived every hard day so far.',
  'Rest is productive too.',
  "It's okay to ask for help.",
  'You are more than your thoughts.',
]

/* ---------------- Breathing patterns ---------------- */
// level: up = expand, down = contract, hold = stay where it is
export const BREATH_PATTERNS = {
  classic: { label: 'Classic 10·10·10', phases: [{ name: 'Inhale', dur: 10, level: 'up' }, { name: 'Exhale', dur: 10, level: 'down' }, { name: 'Rest', dur: 10, level: 'hold' }] },
  light: { label: 'Lighter 4·6', phases: [{ name: 'Inhale', dur: 4, level: 'up' }, { name: 'Exhale', dur: 6, level: 'down' }] },
}

export const BREATH_DURATIONS = [30, 60, 120, 300, 600]
