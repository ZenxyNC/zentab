import React, { useEffect, useMemo, useState } from 'react';

const now = new Date();
function getTime() {
  return {
    minutes: String(now.getMinutes()).padStart(2, '0'),
    hours: String(now.getHours()).padStart(2, '0'),
    today: now.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })
  };
}

function getTimeOfDay() {
  const hour = now.getHours();
  if (hour >= 4 && hour < 10) return "morning";
  if (hour >= 10 && hour < 15) return "afternoon";
  if (hour >= 15 && hour < 19) return "evening";
  if (hour >= 19 && hour < 22) return "night";
  return "midnight"; // 0-4
}

function getGreeting(username) {
  const templates = {
    "morning": [
      `Morning, ${username}.`,
      `Rise and grind, ${username}.`,
      `Main character hours, ${username}.`,
      `Coffee loading, ${username}.`,
      `Let's lock in, ${username}.`,
      `No snooze today, ${username}?`,
      `Fresh tab, fresh start, ${username}.`
    ],
    "afternoon": [
      `Good afternoon, ${username}.`,
      `Still cookin', ${username}?`,
      `Midday vibe check, ${username}.`,
      `Halfway there, ${username}.`,
      `Keep the momentum, ${username}.`,
      `Lunch hit different today?`,
      `Locked in or lurking, ${username}?`
    ],
    "evening": [
      `Evening, ${username}.`,
      `Golden hour, ${username}.`,
      `Wrapping up, ${username}?`,
      `Sun's dippin', ${username}.`,
      `Day's almost in the bag, ${username}.`,
      `One more task, ${username}.`,
      `Wind-down era, ${username}.`
    ],
    "night": [
      `Low battery mode, ${username}?`,
      `Last stretch, ${username}.`,
      `Dark mode on, ${username}.`,
      `Few more reps, ${username}.`,
      `Still grinding, ${username}?`,
      `Night owl detected.`,
      `Almost done, hang tight, ${username}.`
    ],
    "midnight": [
      `Still up, ${username}?`,
      `3am thoughts hit different.`,
      `Just you and the glow, ${username}.`,
      `World's asleep, you're not.`,
      `Chasing deadlines or dreams?`,
      `This ain't a bedtime, ${username}.`,
      `No sleep, all vibes.`
    ]
  }
  const options = templates[getTimeOfDay()]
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