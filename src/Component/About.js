import React from "react";

const About = (props) => {
  console.log("About", props.isAbout);
  return (
    <div className={props.isAbout ? "about" : "about close"}>
      <ul className="about-nav">
        <li>
          <a onClick={() => props.setIsAbout(false)}>Home</a>
        </li>
        <li>
          <a href="https://gofund.me/9e8f222a" target="_blank" rel="noreferrer">
            Contribute
          </a>
        </li>
      </ul>
      <div className="about-content">
        <p>
          What would you say if I told you that we have the opportunity to cut
          our bills in half? Or reduce the price of new cars? It would seem like
          a dream considering in the past year we have been paying double the
          price for basic necessities. The economy is getting worse while
          corporation greed stays the same. Companies like ExxonMobil reported
          record profits for 2022, and who suffered the most, we did. But what
          can we do except complain and bite the bullet? I've had an idea for
          the last year and I truly believe we can make it a reality. But before
          I begin to explain the concept I would like to bring up a movie scene
          that I remember from childhood. The movie is called "A bug's Life" I
          encourage you to watch the scene as it provides a perfect depiction of
          what it's like to go up against a corporation all by yourself.
          <br />
          <br />
          <iframe src="https://www.youtube.com/embed/UI-RFRykjTk"></iframe>
          {/* (
          <a
            // className="cursor-pointer"
            href="https://www.youtube.com/watch?v=UI-RFRykjTk"
          >
            CLICK HERE TO SEE VIDEO
          </a>
          ) */}
        </p>

        <p>
          Have you ever been on the phone with your phone carrier and no matter
          how right you were, they didn't care? Even more so they ignored some
          of our most troubling issues and pretended not to know the solution
          you so badly needed. The problem lies in going up against the
          corporation alone. Even though you pay for their service, you alone
          make no significant difference. This is why customer service has
          gotten worse over the years, there is no accountability. Major
          corporations now do the bare minimum with your concerns and need at
          the bottom of the list. And now the relationship between customer and
          business is nonexistent. So how do we fight back? We fight back
          together. I am going to create a platform in which we can all stay
          informed and communicate as a community to take on some of the biggest
          challenges in corporate America. My fellow consumer, this is Corporate
          Americas WORST nightmare. Let the community talk to the companies for
          you. Let the tech experts call out the lies in the details that you
          didn't even know existed. Millions of brilliant minds will
          collectively go against Corporate America, For your benefit.
        </p>
        <br />
        <p>
          Imagine for a moment, the application is up and running, we have 150
          million members in the community and the current objective is to bring
          down gas prices. The app is extremely simple, you open it and you are
          presented with the title objective "Bringing down Gas Prices" And
          there is more information given about why we are doing this and how.
          With permission, the app sets a reminder on your phone to display the
          objective. For example, we are not going to get gas at shell until
          shell brings their prices down by .50 cents. They have no choice if
          they want their stations to remain open. Once prices drop everyone
          will want to fill up at shell and the rest will follow suit. However,
          to make sure this continues we will pick a different gas company to
          boycott for the next mission. And we have the power to do this. We
          simply need the community.
        </p>
      </div>
    </div>
  );
};

export default About;
