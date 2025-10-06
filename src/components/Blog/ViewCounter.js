'use client';
import React, { useEffect, useState } from 'react';

const ViewCounter = ({ slug, noCount = false, showCount = true }) => {
  const [views, setViews] = useState(0);

  useEffect(() => {
    // Simple mock view counter for demo
    // You can replace this with your actual analytics solution
    const randomViews = Math.floor(Math.random() * 1000) + 50;
    setViews(randomViews);

    // If you want to use localStorage to persist views:
    // const storedViews = localStorage.getItem(`views-${slug}`) || randomViews;
    // setViews(parseInt(storedViews));

    // If you want to increment views (only when noCount is false):
    // if (!noCount) {
    //   const newViews = parseInt(storedViews) + 1;
    //   localStorage.setItem(`views-${slug}`, newViews.toString());
    //   setViews(newViews);
    // }
  }, [slug, noCount]);

  return showCount ? (
    <div>
      {views} view{views === 1 ? '' : 's'}
    </div>
  ) : null;
};

export default ViewCounter;
