
import { useState, useEffect } from "react";
import "./App.css";

const stickers = {
  welcome: "/assets/shinchan/shinchan/Shin%20Chan%20Wow%20Sticker%20by%20Shin%20chan%20Official.gif",
  angry: "/assets/shinchan/shinchan/adamant%20shinchan.gif",
  happy: "/assets/shinchan/shinchan/Shin%20Chan%20Ok%20Sticker%20by%20Shin%20chan%20Official.gif",
  dancing: "/assets/shinchan/shinchan/shinchan%20dance.gif",
  love: "/assets/shinchan/shinchan/Crayon%20Shinchan%20Love%20Sticker%20by%20Shin%20chan%20Official.gif",
  confused: "/assets/shinchan/shinchan/No%20Idea%20What%20Sticker%20by%20Shin%20chan%20Official.gif",
  shy: "/assets/shinchan/shinchan/shy%20shinchan.gif",
  star: "/assets/shinchan/shinchan/shinchan%20star%20eyes.gif",
  wrong: "/assets/shinchan/shinchan/Shin%20Chan%20Whatever%20Sticker%20by%20Shin%20chan%20Official.gif",
  mischievous: "/assets/shinchan/shinchan/mischiveous%20shinchan.gif",
  wow: "/assets/shinchan/shinchan/Shin%20Chan%20Wow%20Sticker%20by%20Shin%20chan%20Official.gif",
  mitsy: "/assets/shinchan/shinchan/mitsy.gif",
};

const memoryPhotos = [
  { id: 1, src: "/assets/shinchan/memories/image%204.jpeg", caption: "Beautiful memories", note: "a moment to remember" },
  { id: 2, src: "/assets/shinchan/memories/image%205.jpeg", caption: "Happy days", note: "made with love" },
  { id: 3, src: "/assets/shinchan/memories/image%206.jpeg", caption: "Little moments", note: "forever special" },
  { id: 4, src: "/assets/shinchan/memories/image%207.jpeg", caption: "Sweet memories", note: "never forget" },
  { id: 5, src: "/assets/shinchan/memories/image%208.jpeg", caption: "Our memories", note: "kept close" },
  { id: 6, src: "/assets/shinchan/memories/image%209.jpeg", caption: "Lovely days", note: "one for the heart" },
  { id: 7, src: "/assets/shinchan/memories/image%2010.jpeg", caption: "Special moments", note: "always treasured" },
  { id: 8, src: "/assets/shinchan/memories/image%2011.jpeg", caption: "Forever favourite", note: "kept close" },
  { id: 9, src: "/assets/shinchan/memories/image%2012.jpeg", caption: "Precious times", note: "a little happiness" },
  { id: 10, src: "/assets/shinchan/memories/Snapchat-1048995971.jpg", caption: "A special smile", note: "picture perfect" },
  { id: 11, src: "/assets/shinchan/memories/WhatsApp%20Image%202026-12-20%20at%203.38.06%20PM.jpeg", caption: "Beautiful moments", note: "one to cherish" },
  { id: 12, src: "/assets/shinchan/memories/WhatsApp%20Image%202026-12-20%20at%203.38.14%20PM.jpeg", caption: "Happy memories", note: "always in my heart" },
  { id: 13, src: "/assets/shinchan/memories/WhatsApp%20Image%202026-12-20%20at%203.38.23%20PM.jpeg", caption: "Just wonderful", note: "made with love" },
];

const quizQuestions = [
  {
    question: "What's my biggest weakness?",
    options: ["Food 🍕", "Overthinking 🤯", "Sleeping 😴", "Shopping 🛍️"],
    correct: 0,
    reaction: "You should know this by now! 😂",
  },
  {
    question: "What's my favourite travel destination?",
    options: ["Paris 🇫🇷", "Switzerland 🇨🇭", "Japan 🇯🇵", "Somewhere peaceful 🌸"],
    correct: 0,
    reaction: "Paris is calling! 🇫🇷",
  },
  {
    question: "What would I do if I became rich tomorrow?",
    options: ["Buy my dream house 🏡", "Travel the world ✈️", "Shop without checking prices 🛍️", "Disappear from everyone's reach 😂"],
    correct: 1,
    reaction: "Pack your bags! We're travelling! ✈️",
  },
  {
    question: "What kind of husband would suit me?",
    options: ["Calm and patient", "Funny and playful", "Caring and understanding", "Someone who can handle my drama 😂"],
    correct: 3,
    reaction: "He definitely needs patience! 🤣💍",
  },
  {
    question: "What's my favourite way to spend free time?",
    options: ["Watching movies 🎬", "Scrolling Instagram 📱", "Creating something 🎨", "Sleeping peacefully 😴"],
    correct: 1,
    reaction: "Instagram knows everything about me! 😂",
  },
  {
    question: "How would you describe me in one word?",
    options: ["Crazy 😂", "Creative 🎨", "Ambitious 🚀", "Unpredictable 🤭"],
    correct: 3,
    reaction: "You finally understood me! 🤣❤️",
  },
];

const birthdayLetter = `To My Favourite Human, Jananipriya! 💌

Happiest Birthday, you crazy human! ❤️

First of all, congratulations on surviving another year of being YOU! 😂 Honestly, I don't know how you manage to be this special and this annoying at the same time. But I guess that's your talent!

Jokes apart, I'm genuinely so happy to have you in my life. You're not just a friend; you're one of those people who make ordinary days feel a little more special. The random conversations, silly laughs, unforgettable moments and even the little nonsense we do together — I'll always treasure them.

I may not say it every day, but you really mean a lot to me. Thank you for being someone I can laugh with, share moments with and create memories with. I'm grateful for all the little memories we've made, and I hope we get to create a million more.

May life give you all the happiness, love and beautiful things you deserve. May you travel the whole world, achieve everything you've dreamed of, find endless reasons to smile and become the person you've always wanted to be.

And one VERY IMPORTANT wish: PLEASE GET MARRIED BEFORE ME! 🤣💍 Not because I'm rushing you, but because I need to enjoy your wedding food, eat without limits, dance like there's no tomorrow and have the best time ever! 😂🍗 Consider this my official birthday wish!

And please, don't become too famous and forget me! I won't forgive you. 🤣

No matter how much we tease each other, argue over silly things or act completely crazy, I hope our friendship stays this beautiful for years to come. Even when life gets busy and things change, I hope we never lose this bond.

Keep smiling, keep shining and never stop being your wonderfully unpredictable self.

Once again, HAPPY BIRTHDAY, JANANIPRIYA! 🎂❤️

Here's to more laughter, more adventures, more memories and many more years of our madness!

With lots of love, laughter and a little bit of madness,

Your favourite torture (obviously 😌) ♡`;

function PhotoPlaceholder({ photo }) {
  return (
    <div className="memory-photo">
      <img className="memory-image" src={photo.src} alt={photo.caption} />
      <div className="photo-caption">{photo.caption}</div>
      <div className="photo-note">{photo.note}</div>
    </div>
  );
}

/* ---------------- CHOCOLATE BIRTHDAY CAKE ---------------- */

function CakeStudio({ stickers, onBack, onCelebrate }) {
  const [blown, setBlown] = useState(false);

  const confetti = Array.from({ length: 45 }, (_, i) => i);
  const balloonColors = ["pink", "purple", "blue", "yellow", "red"];

  return (
    <div className="simple-cake-studio">
      {!blown ? (
        <>
          <h1 className="cake-heading">Make a Birthday Wish! 🎂</h1>

          <p className="cake-subheading">
            One special cake for one special girl!
          </p>

          <div className="simple-cake chocolate-cake">
            <div className="cake-candles">
              {[1, 2, 3, 4, 5].map((candle) => (
                <div className="cake-candle" key={candle}>
                  <div className="candle-stick" />
                  <span className="cake-flame" />
                </div>
              ))}
            </div>

            <div className="cake-tier cake-tier-top chocolate-tier-top">
              <div className="cake-frosting chocolate-frosting" />
            </div>

            <div className="cake-tier cake-tier-bottom chocolate-tier-bottom">
              <div className="cake-frosting chocolate-frosting" />
            </div>

            <div className="cake-plate chocolate-cake-plate" />
          </div>

          <p className="cake-wish">
            Close your eyes and make a wish! ✨
          </p>

          <button
            className="yes-button blow-button"
            onClick={() => setBlown(true)}
          >
            BLOW CANDLES 🎂
          </button>

          <button className="no-button cake-back-button" onClick={onBack}>
            ← BACK TO LETTER
          </button>
        </>
      ) : (
        <div className="birthday-celebration">
          {confetti.map((item) => (
            <span
              className="celebration-confetti"
              key={item}
              style={{
                left: `${(item * 37) % 100}%`,
                animationDelay: `${(item % 10) * 0.2}s`,
                backgroundColor: [
                  "#ff5caa",
                  "#ffd166",
                  "#9b5de5",
                  "#00bbf9",
                  "#06d6a0",
                ][item % 5],
              }}
            />
          ))}

          <div className="celebration-balloons">
            {balloonColors.map((color, i) => (
              <span
                key={color}
                className={`birthday-balloon balloon-${color}`}
                style={{ animationDelay: `${i * 0.25}s` }}
              />
            ))}
          </div>

          <h1 className="yeah-heading">YEAH!!! 🎉</h1>

          <h2 className="birthday-message">
            HAPPY BIRTHDAY, JANANIPRIYA!
          </h2>

          <p className="celebration-text">
            Your wish is on its way! Keep smiling and shining! 💗
          </p>

          <div className="shinchan-party">
            <img src={stickers.dancing} alt="Shinchan dancing" />
            <img src={stickers.love} alt="Shinchan celebrating" />
            <img src={stickers.shy} alt="Shinchan being shy" />
            <img src={stickers.star} alt="Shinchan with star eyes" />
            <img src={stickers.mischievous} alt="Mischievous Shinchan" />
            <img src={stickers.dancing} alt="Dancing Shinchan" />
          </div>

          <h3 className="party-caption">
            SHINCHAN & FRIENDS ARE CELEBRATING YOU! 🥳
          </h3>

          <button className="yes-button" onClick={onCelebrate}>
            LET'S CELEBRATE! 🎉
          </button>

          <button className="no-button cake-back-button" onClick={onBack}>
            ← BACK TO LETTER
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- MAIN BIRTHDAY WEBSITE ---------------- */

function App() {
  const [page, setPage] = useState("welcome");
  const [answer, setAnswer] = useState("");

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const [letterOpened, setLetterOpened] = useState(false);
  const [envelopeOpening, setEnvelopeOpening] = useState(false);

  const openGift = (gift) => setPage(gift);
  const goBack = () => setPage("gifts");

  const startQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
    setPage("quiz");
  };

  const selectAnswer = (optionIndex) => {
    if (selectedOption !== null) return;

    setSelectedOption(optionIndex);

    if (optionIndex === quizQuestions[quizIndex].correct) {
      setScore((previous) => previous + 1);
    }
  };

  const nextQuestion = () => {
    if (quizIndex === quizQuestions.length - 1) {
      setQuizFinished(true);
    } else {
      setQuizIndex((previous) => previous + 1);
      setSelectedOption(null);
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  useEffect(() => {
    if (!envelopeOpening) return;

    const timer = setTimeout(() => setLetterOpened(true), 1500);
    return () => clearTimeout(timer);
  }, [envelopeOpening]);

  const currentQuestion = quizQuestions[quizIndex];

  const resultSticker =
    score >= 5 ? stickers.mischievous : score >= 3 ? stickers.wow : stickers.mitsy;

  const resultHeading =
    score >= 5
      ? "YOU KNOW ME BETTER!!!! 🥹❤️"
      : score >= 3
      ? "NEED TO KNOW MORE... 😂"
      : "YOU DON'T KNOW ABOUT ME! 😭";

  const resultMessage =
    score >= 5
      ? "Okayyy! You know me REALLY well! You deserve a special place in my life! ❤️"
      : score >= 3
      ? "Not bad! But there's still so much you don't know about me. We need more conversations! 🤭"
      : "WHO ARE YOU?! Do we even know each other?! Pay more attention to me! 😭🤣";

  return (
    <main className="birthday-page">
      <div className="gingham-border top-border"></div>
      <div className="gingham-border bottom-border"></div>
      <div className="floating-decoration hearts">♡ ♥ ♡</div>
      <div className="floating-decoration stars">✦ ✧ ★</div>

      {/* WELCOME PAGE */}
      {page === "welcome" && (
        <section className="invitation-card">
          <div className="tiny-label">A LITTLE SURPRISE FOR YOU</div>

          <div className="character-container">
            <img
              className="shinchan"
              src={
                answer === "no"
                  ? stickers.angry
                  : answer === "yes"
                  ? stickers.dancing
                  : stickers.welcome
              }
              alt="Shin-chan"
            />
          </div>

          {answer === "" && (
            <>
              <h1>
                Hey Jananipriya! <span className="pink-heart">♥</span>
              </h1>

              <p className="invitation-text">
                I have made something special for you.
                <br />
                Do you wanna see it?
              </p>

              <div className="button-container">
                <button
                  className="yes-button"
                  onClick={() => {
                    setAnswer("yes");
                    setTimeout(() => setPage("gifts"), 700);
                  }}
                >
                  YES! ♡
                </button>

                <button className="no-button" onClick={() => setAnswer("no")}>
                  NO
                </button>
              </div>
            </>
          )}

          {answer === "no" && (
            <div className="reaction">
              <h1>HOW DARE YOU?! 😭</h1>
              <p>Shin-chan is not happy with that answer!</p>
              <button className="yes-button" onClick={() => setAnswer("")}>
                TRY AGAIN ♡
              </button>
            </div>
          )}

          <div className="bottom-caption">MADE WITH LOVE, JUST FOR YOU ♡</div>
        </section>
      )}

      {/* THREE GIFTS */}
      {page === "gifts" && (
        <section className="gift-screen">
          <div className="tiny-label">SPECIAL DELIVERY FOR JANANIPRIYA</div>

          <img className="gift-shinchan" src={stickers.love} alt="Shin-chan" />

          <h1>Choose Your Surprise!</h1>
          <p className="gift-subtitle">
            Three little gifts, made with lots of love.
          </p>

          <div className="gift-container">
            <button
              type="button"
              className="gift-box"
              onClick={() => openGift("memory")}
            >
              <span className="gift-lid"></span>
              <span className="gift-ribbon"></span>
              <span className="gift-bow">
                <span></span>
                <span></span>
              </span>
              <span className="gift-name">GIFT 1</span>
            </button>

            <button
              type="button"
              className="gift-box"
              onClick={startQuiz}
            >
              <span className="gift-lid"></span>
              <span className="gift-ribbon"></span>
              <span className="gift-bow">
                <span></span>
                <span></span>
              </span>
              <span className="gift-name">GIFT 2</span>
            </button>

            <button
              type="button"
              className="gift-box"
              onClick={() => {
                setLetterOpened(false);
                setEnvelopeOpening(false);
                openGift("letter");
              }}
            >
              <span className="gift-lid"></span>
              <span className="gift-ribbon"></span>
              <span className="gift-bow">
                <span></span>
                <span></span>
              </span>
              <span className="gift-name">GIFT 3</span>
            </button>
          </div>

          <div className="bottom-caption">OPEN THEM ONE BY ONE ♡</div>
        </section>
      )}

      {/* MEMORY WALL */}
      {page === "memory" && (
        <section className="memory-wall">
          <div className="fairy-lights">
            <span>✦</span><span>✧</span><span>✦</span><span>✧</span>
            <span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span>
          </div>

          <div className="wall-heading">
            <span className="wall-kicker">A COLLECTION OF LITTLE MOMENTS</span>
            <h1>Our Memory Wall</h1>
            <p>Some moments deserve to stay forever ♡</p>
          </div>

          <div className="memory-collage">
            <article className="scrap-sheet sheet-left">
              <div className="paper-tape tape-top"></div>
              <span className="sheet-number">01 / MEMORIES</span>

              <div className="sheet-photo large-photo">
                <PhotoPlaceholder photo={memoryPhotos[0]} />
              </div>

              <div className="sheet-photo small-photo">
                <PhotoPlaceholder photo={memoryPhotos[1]} />
              </div>

              <div className="sheet-photo small-photo">
                <PhotoPlaceholder photo={memoryPhotos[2]} />
              </div>

              <span className="sheet-handwriting">the little things ♡</span>
            </article>

            <article className="scrap-sheet sheet-top">
              <div className="paper-tape tape-top"></div>
              <span className="sheet-number">02 / HAPPY DAYS</span>

              <div className="photo-pair">
                <div className="sheet-photo">
                  <PhotoPlaceholder photo={memoryPhotos[3]} />
                </div>
                <div className="sheet-photo">
                  <PhotoPlaceholder photo={memoryPhotos[4]} />
                </div>
              </div>

              <div className="sheet-stamp">GOOD<br />TIMES</div>
              <span className="sheet-handwriting">best moments</span>
            </article>

            <article className="scrap-sheet sheet-right">
              <div className="paper-tape tape-top"></div>
              <span className="sheet-number">03 / FAVOURITES</span>

              <div className="sheet-photo">
                <PhotoPlaceholder photo={memoryPhotos[5]} />
              </div>

              <div className="sheet-photo">
                <PhotoPlaceholder photo={memoryPhotos[6]} />
              </div>

              <span className="sheet-handwriting">made with love ♡</span>
            </article>

            <article className="scrap-sheet sheet-bottom">
              <div className="paper-tape tape-top"></div>
              <span className="sheet-number">04 / FOREVER</span>

              <div className="photo-pair">
                <div className="sheet-photo">
                  <PhotoPlaceholder photo={memoryPhotos[7]} />
                </div>

                <div className="memory-quote">
                  <span>“</span>
                  The best memories are made of little moments.
                  <small>— KEEP THIS FOREVER —</small>
                </div>
              </div>

              <span className="sheet-handwriting">always remember ✿</span>
            </article>
          </div>

          <div className="extra-memories">
            <div className="extra-heading">
              <span className="wall-kicker">MORE LITTLE TREASURES</span>
              <h2>And the memories continue...</h2>
              <p>Because 8 pictures could never be enough ♡</p>
            </div>

            <div className="extra-photo-grid">
              {memoryPhotos.slice(8).map((photo) => (
                <article className="extra-photo-card" key={photo.id}>
                  <div className="paper-tape"></div>
                  <PhotoPlaceholder photo={photo} />
                </article>
              ))}
            </div>
          </div>

          <div className="wall-bottom">
            <span>MADE WITH LOVE FOR JANANIPRIYA</span>
            <span>✦ ♡ ✦</span>
          </div>

          <div className="wall-navigation">
            <img
              className="wall-sticker sticker-one"
              src={stickers.love}
              alt="Shinchan on the left"
            />

            <button className="wall-back-button" onClick={goBack}>
              ← BACK TO GIFTS
            </button>

            <img
              className="wall-sticker sticker-two"
              src={stickers.shy}
              alt="Shinchan on the right"
            />
          </div>
        </section>
      )}

      {/* FUNNY QUIZ */}
      {page === "quiz" && (
        <section className="fun-quiz-page">
          {!quizFinished ? (
            <div className="quiz-card">
              <div className="tiny-label">JANANIPRIYA'S LITTLE TEST</div>

              <img
                className="quiz-shinchan"
                src={
                  selectedOption === null
                    ? stickers.confused
                    : selectedOption === currentQuestion.correct
                    ? stickers.happy
                    : stickers.wrong
                }
                alt="Shin-chan reaction"
              />

              <h1>How Well Do You Know Me? 🤭</h1>

              <div className="quiz-progress">
                <span>
                  QUESTION {quizIndex + 1} OF {quizQuestions.length}
                </span>
                <span>SCORE: {score}</span>
              </div>

              <div className="quiz-progress-track">
                <div
                  className="quiz-progress-fill"
                  style={{
                    width: `${((quizIndex + 1) / quizQuestions.length) * 100}%`,
                  }}
                ></div>
              </div>

              <h2 className="quiz-question">{currentQuestion.question}</h2>

              <div className="quiz-options">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = index === currentQuestion.correct;
                  const isSelected = selectedOption === index;

                  let optionClass = "quiz-option";

                  if (selectedOption !== null && isCorrect) {
                    optionClass += " correct-option";
                  } else if (isSelected && !isCorrect) {
                    optionClass += " wrong-option";
                  }

                  return (
                    <button
                      key={index}
                      className={optionClass}
                      onClick={() => selectAnswer(index)}
                      disabled={selectedOption !== null}
                    >
                      <span className="option-letter">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span>{option}</span>

                      {selectedOption !== null && isCorrect && (
                        <span className="option-mark">✓</span>
                      )}

                      {isSelected && !isCorrect && (
                        <span className="option-mark">✕</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="quiz-feedback">
                  {selectedOption === currentQuestion.correct ? (
                    <>
                      <h3>YAYYY! Correct answer! 🥳</h3>
                      <p>{currentQuestion.reaction}</p>
                    </>
                  ) : (
                    <>
                      <h3>OOPS! Wrong answer! 😂</h3>
                      <p>
                        The correct answer is:{" "}
                        <strong>
                          {currentQuestion.options[currentQuestion.correct]}
                        </strong>
                      </p>
                      <p>Better luck on the next one! 🤭</p>
                    </>
                  )}

                  <button
                    className="yes-button quiz-next-button"
                    onClick={nextQuestion}
                  >
                    {quizIndex === quizQuestions.length - 1
                      ? "SEE MY RESULT ♡"
                      : "NEXT QUESTION →"}
                  </button>
                </div>
              )}

              <div className="bottom-caption">
                THINK CAREFULLY... I AM WATCHING! 👀
              </div>
            </div>
          ) : (
            <div className="quiz-result-card">
              <div className="tiny-label">QUIZ COMPLETED!</div>

              <img
                className="quiz-result-sticker"
                src={resultSticker}
                alt="Shin-chan result reaction"
              />

              <h1>{resultHeading}</h1>

              <div className="quiz-final-score">
                {score} <span>/ 6</span>
              </div>

              <p className="quiz-result-message">{resultMessage}</p>

              <div className="quiz-result-buttons">
                <button className="yes-button" onClick={restartQuiz}>
                  PLAY AGAIN ↻
                </button>

                <button className="no-button" onClick={goBack}>
                  BACK TO GIFTS
                </button>
              </div>

              <div className="bottom-caption">
                MADE WITH LOVE FOR JANANIPRIYA ♡
              </div>
            </div>
          )}
        </section>
      )}

      {/* BIRTHDAY LETTER */}
      {page === "letter" && (
        <section className="letter-screen">
          <div className="letter-heading">
            <div className="tiny-label">A LITTLE SOMETHING FROM MY HEART</div>
            <h1>A Letter For You 💌</h1>
            <p>Some things are better said from the heart ♡</p>
          </div>

          {!letterOpened ? (
            <div className={`envelope-stage ${envelopeOpening ? "opening" : ""}`}>
              <img
                className="letter-shinchan"
                src={stickers.love}
                alt="Shin-chan"
              />

              <div className="envelope">
                <div className="envelope-back"></div>
                <div className="envelope-paper"></div>
                <div className="envelope-flap"></div>
                <div className="envelope-front"></div>
                <div className="envelope-heart">♥</div>
                <div className="envelope-stamp">FOR YOU ♡</div>
              </div>

              <h2>You've got a little letter!</h2>
              <p>Someone has something special to tell you...</p>

              <button
                className="yes-button open-letter-button"
                onClick={() => setEnvelopeOpening(true)}
                disabled={envelopeOpening}
              >
                {envelopeOpening
                  ? "OPENING YOUR LETTER... 💗"
                  : "OPEN MY LETTER 💌"}
              </button>
            </div>
          ) : (
            <div className="letter-reveal">
              <div className="letter-paper">
                <div className="letter-paper-decoration">✿ ♡ ✿</div>

                <div className="letter-topline">
                  <span>THE LITTLE THINGS</span>
                  <span>20 • 12 • 2026</span>
                </div>

                <h2>To My Favourite Human, Jananipriya! 💌</h2>

                <div className="letter-body">
                  {birthdayLetter.replace(
                    "To My Favourite Human, Jananipriya! 💌\n\n",
                    ""
                  )}
                </div>

                <div className="letter-signoff">
                  <img src={stickers.shy} alt="Shin-chan" />
                  <span>Forever your favourite torture ♡</span>
                </div>

                <div className="letter-bottom-decoration">
                  MADE WITH LOVE ♡
                </div>
              </div>

              <img
                className="letter-side-sticker"
                src={stickers.star}
                alt="Shin-chan"
              />

              <div className="letter-navigation">
                <button
                  className="yes-button"
                  onClick={() => setPage("cake")}
                >
                  LET'S HAVE SOME CAKE! 🎂
                </button>

                <button
                  className="no-button letter-back-button"
                  onClick={goBack}
                >
                  ← BACK TO GIFTS
                </button>
              </div>
            </div>
          )}

          <div className="bottom-caption">
            A FRIENDSHIP FULL OF MADNESS ♡
          </div>
        </section>
      )}

      {/* CHOCOLATE BIRTHDAY CAKE */}
      {page === "cake" && (
        <CakeStudio
          stickers={stickers}
          onBack={() => setPage("letter")}
          onCelebrate={() => setPage("final")}
        />
      )}

      {/* FINAL BIRTHDAY CELEBRATION */}
      {page === "final" && (
        <section className="final-celebration">
          <div className="tiny-label">THE BIG FINALE IS HERE!</div>

          <div className="final-confetti">
            🎉 ✨ 🎊 💗 🎈 🎁 ✨ 🎉
          </div>

          <img
            className="final-shinchan"
            src={stickers.dancing}
            alt="Dancing Shin-chan"
          />

          <h1>HAPPY BIRTHDAY, JANANIPRIYA! 🎂</h1>

          <p className="final-message">
            May your life always be filled with happiness,
            laughter, love and beautiful memories! ❤️
          </p>

          <h2>Keep Smiling, Birthday Girl! 🥳</h2>

          <div className="final-decorations">
            🎈 🎊 🎁 💗 🎉 🎂 ✨
          </div>

          <p className="final-signoff">
            With lots of love, from your favourite torture! ♡
          </p>

          <button
            className="yes-button"
            onClick={() => {
              setAnswer("");
              setPage("welcome");
            }}
          >
            REPLAY THE SURPRISE ↻
          </button>
        </section>
      )}
    </main>
  );
}

export default App;
