import React, { useEffect, useMemo, useState } from 'react';

function getTime() {
  const now = new Date();
  return {
    minutes: String(now.getMinutes()).padStart(2, '0'),
    hours: String(now.getHours()).padStart(2, '0'),
    today: now.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })
  };
}

function getTimeOfDay(date) {
  const hour = date.getHours()
  if (hour < 3) return "midnight"
  if (hour < 6) return "dawn"
  if (hour < 11) return "morning"
  if (hour < 15) return "noon"
  if (hour < 18) return "afternoon"
  return "night"
}

function getGreeting(username, date = new Date()) {
  const templates = {
    "midnight": [
      `Quiet hours, open road.`,
      `Hey ${username}, no rush at all.`,
      `The internet moves slower now.`,
      `Take the scenic route, ${username}.`,
      `Where will the web take you?`,
      `Low volume, high possibility.`,
      `${username}, nothing's loud right now.`,
      `Small hours, ${username}, big ideas.`,
      `Good to see you, ${username}.`,
      `Anything goes, ${username}.`,
      `What's pulling your curiosity, ${username}?`,
      `Even the pixels sound hushed.`,
      `Looking for something?`,
      `Ever notice how calm it gets?`,
      `Just you and the open web.`,
      `Fresh thoughts welcome, ${username}.`,
      `Your corner of the web awaits.`,
      `Settle in, ${username}.`,
      `Ideas travel farther in stillness.`,
      `Whatever it is, ${username}, go ahead.`
    ],
    "dawn": [
      `Still hushed out there.`,
      `Hey ${username}, the world's still stretching.`,
      `Calm is the default setting.`,
      `Easy pace, ${username}.`,
      `Heard any good ideas lately?`,
      `${username}, the web is all yours.`,
      `Anything worth wondering about?`,
      `Hello there, ${username}.`,
      `Where to first, ${username}?`,
      `Soft footsteps, loud ideas.`,
      `Take a slow lap around the web.`,
      `Curiosity doesn't keep office hours.`,
      `Make yourself at home, ${username}.`,
      `Isn't it peaceful in here?`,
      `Nobody's keeping score, ${username}.`,
      `Blank page, endless directions.`,
      `Good company in quiet hours.`,
      `Settle in, ${username}.`,
      `Smooth sailing, ${username}, all the way.`,
      `Everything's within reach, ${username}.`
    ],
    "morning": [
      `Morning to you, ${username}.`,
      `Fresh page, plenty of ink.`,
      `Energy's warming up.`,
      `Plenty of runway ahead.`,
      `What's the plan, ${username}?`,
      `Momentum starts small, ${username}.`,
      `Easing in, or diving in?`,
      `Where shall we begin?`,
      `Hi ${username}, glad you dropped in.`,
      `Things are looking up.`,
      `Any rabbit holes planned?`,
      `Your move, ${username}.`,
      `Rooting for you, ${username}!`,
      `Anything can start here.`,
      `Wander a little, ${username}, then decide.`,
      `Ideas are queuing up.`,
      `A good stretch for wondering.`,
      `Bring your curiosity, ${username}.`,
      `Good things are loading.`,
      `Optimism looks good on you, ${username}.`
    ],
    "noon": [
      `Momentum looks good on you, ${username}.`,
      `Hey ${username}, the web's still wide open.`,
      `Perfect spot for a detour.`,
      `Steady beats frantic, ${username}.`,
      `How's the rhythm going?`,
      `Cruising speed suits you, ${username}.`,
      `Hello, ${username}, hope it's going well.`,
      `Good flow in here, ${username}.`,
      `What's catching your interest?`,
      `Rolling along, ${username}!`,
      `The in-between hours are underrated.`,
      `Tempo check: smooth or spicy?`,
      `No need to sprint, ${username}.`,
      `Gears are turning.`,
      `Wander on, ${username}.`,
      `Still plenty of curiosity in the tank.`,
      `Your pace is the right pace.`,
      `Nice to see you.`,
      `Everything feels in motion.`,
      `Any good finds lately, ${username}?`
    ],
    "afternoon": [
      `The second half is yours, ${username}.`,
      `Steady does it, ${username}.`,
      `Afternoon to you, ${username}.`,
      `Keep it light, ${username}.`,
      `How's it going, ${username}?`,
      `Small joys count, ${username}.`,
      `Hey ${username}, hope it's treating you well.`,
      `Gentle momentum.`,
      `Still plenty of curiosity in the tank.`,
      `Anything catching your eye?`,
      `Calm, collected, curious.`,
      `Glad you stopped by.`,
      `Take the long way, ${username}.`,
      `Coasting or climbing, ${username}?`,
      `Pleasant stretch.`,
      `Today's still got surprises.`,
      `Make room for a good thought.`,
      `Whatever you're into, ${username}, enjoy it.`,
      `Nice rhythm in here.`,
      `What's on the mind, ${username}?`
    ],
    "night": [
      `Easy now, ${username}.`,
      `Soft landing, ${username}.`,
      `Slow lane's open, ${username}.`,
      `Reflection is optional here.`,
      `Look who's here, ${username}.`,
      `Cozy corner of the internet.`,
      `Anything on your mind, ${username}?`,
      `Wander wherever, ${username}.`,
      `Finish something, or don't.`,
      `Hello, ${username}, hope it's been kind.`,
      `Curiosity never clocks out.`,
      `Low stakes, good company.`,
      `Good to see you.`,
      `Wrapping up or wandering?`,
      `What's one thing you've learned lately?`,
      `Calm waters from here, ${username}.`,
      `Mind's free to roam, ${username}.`,
      `Seen anything worth sharing?`,
      `Plenty of thoughts worth thinking.`,
      `Here's to a good stretch, ${username}.`
    ]
  }
  const options = templates[getTimeOfDay(date)]
  return options[Math.floor(Math.random() * options.length)]
}

export default function TimeGreet({ showTime = true, showGreeting = true, username = "Someone" }) {
  const [time, setTime] = useState(getTime());
  const greeting = useMemo(() => getGreeting(username), [username]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(getTime());
    }, 2000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className='flex flex-col absolute left-8'>

      <div className='w-max h-max flex flex-row items-center gap-6 relative'>
        {/* Clock */}

        {showTime &&
          <>
            <div className=' font-bold text-text-primary text-[52px] p-0! m-0! leading-16'>{time.hours}:{time.minutes}</div>
            <div className='w-0.75 self-stretch bg-border rounded-full'/>
          </>
        }

        {/* Greeting */}
        {showGreeting &&
          <div className='text-[32px] font-semibold'>{greeting}</div>
        }
      </div>

      {/* Date */}
      {showTime &&
        <div className='text-text-primary/60 text-base'>{time.today}</div>
      }
    </section>

  );
}