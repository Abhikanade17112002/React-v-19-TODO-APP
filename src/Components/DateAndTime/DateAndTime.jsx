import React, { useEffect, useState } from 'react'
import { BsCalendar2Date } from "react-icons/bs";
import { MdAccessTime } from "react-icons/md";
const DateAndTime = () => {

      const [dateTime, setDateTime] = useState({
    date: "",
    time: ""
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      
      const formattedDate = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const formattedTime = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      setDateTime({ date: formattedDate, time: formattedTime });
    }, 1000);

    return () => clearInterval(timer);
  }, []);


  return (
    <div className='date-and-time'>
        <div className="date">
            <div className="">{dateTime.date}</div>
            <div className=""><BsCalendar2Date /></div>
        </div>
        
        <div className="time">
            <div className="">{dateTime.time}</div>
            <div className=""><MdAccessTime /></div>
        </div>
        </div>
  )
}

export default DateAndTime