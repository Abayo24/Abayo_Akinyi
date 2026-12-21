export type Block =
  | { type: "p" | "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  imageAlt: string;
  /** Wrap inline code in backticks. */
  body: Block[];
};

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string): Block => ({ type: "h2", text });
const list = (...items: string[]): Block => ({ type: "list", items });
const code = (source: string): Block => ({ type: "code", code: source.trim() });

export const posts: Post[] = [
  {
    slug: "mpesa-integrations-kenya",
    title: "Designing for M-Pesa: what most tutorials get wrong",
    excerpt:
      "Sending an STK push is the easy part. Here is how I handle duplicate callbacks, missing callbacks and double taps.",
    date: "2026-12-21",
    image: "/images/blog/mpesa-integrations-kenya.jpg",
    imageAlt: "Illustration of a payment prompt on a phone, followed by confirm, check and record steps",
    body: [
      p("Most M-Pesa tutorials end at the same place: you call the STK push endpoint, a prompt appears on the phone, and everyone celebrates. That is the demo. The product starts after it, when the customer closes the page, the network drops, or the same confirmation arrives twice."),
      p("I worked through these problems while building Mtindo, a booking and payments platform for Kenyan salons and barbershops. These are the rules I now start with."),
      h2("An accepted request is not a payment"),
      p("When Daraja accepts an STK push, it returns a `CheckoutRequestID`. That only means the prompt is on its way. The customer can still cancel, enter the wrong PIN, have too little money or ignore it."),
      p("So the first thing to save is a pending request, not a payment. The interface should say \"Check your phone\", never \"Paid\", until you have a confirmed result."),
      h2("Treat the callback as a hint, not proof"),
      p("The result arrives as a request to a URL you provide. Daraja's callbacks are not signed, so anyone who discovers that URL could send you a convincing message saying a payment succeeded."),
      p("I put a secret in the callback path, but I don't rely on it alone. When a callback reports success, the server asks Daraja directly with an STK query before recording anything. It also checks that the amount matches the one requested."),
      code(`
// The callback tells us to look. The query tells us what happened.
const result = await stkQuery(creds, checkoutRequestId);

if (result.resultCode !== 0) return markFailed(request);
if (callback.amount !== request.amount) return flagForReview(request);

await recordPayment(request);
      `),
      h2("Expect everything twice"),
      p("Callbacks can be repeated. People double-tap buttons. Phones on weak connections retry. If any of these creates a second payment, the business loses trust in your numbers immediately."),
      p("Two habits prevent it:"),
      list(
        "Claim each request once. Update it from pending to processing in a single database step, and only continue if that update changed a row. The second callback finds nothing to claim and stops.",
        "Give every payment an idempotency key, unique in the database. A repeated submission then returns the first payment instead of creating another.",
      ),
      code(`
const claimed = await db.paymentRequest.updateMany({
  where: { checkoutRequestId, status: "PENDING" },
  data: { status: "PROCESSING" },
});

if (claimed.count === 0) return; // someone already handled it
      `),
      h2("Plan for the callback that never comes"),
      p("Sometimes there is no callback at all. If your system only listens, that payment stays pending forever while the customer holds an M-Pesa message saying they paid."),
      p("A scheduled job should look for requests that have been pending too long and ask Daraja what happened. It is a small piece of code, and it saves someone at the front desk from an awkward argument."),
      h2("Keep the ledger boring"),
      p("I store amounts as whole shillings and never edit a recorded payment. A refund is a new entry, not a change to the old one. When an owner asks why today's total looks different, the history can answer."),
      p("It also pays to remember how shops really work. Some customers pay in cash, and some send money directly to the till. A manual entry with the M-Pesa code is not a workaround. It is part of the design."),
      h2("The checklist"),
      list(
        "Save a pending request before showing success.",
        "Verify results with a query, and check the amount.",
        "Process each callback only once.",
        "Reconcile requests that get stuck.",
        "Never edit payment history.",
        "Keep credentials and every Daraja call on the server.",
      ),
      p("None of this shows up in a demo. It shows up on a busy Saturday, when the numbers still match."),
    ],
  },
  {
    slug: "solo-dev-component-architecture",
    title: "Structuring a React app as a solo developer",
    excerpt:
      "How I organised SisterHood so one person could build it, change it and still find everything.",
    date: "2026-12-21",
    image: "/images/blog/solo-dev-component-architecture.jpg",
    imageAlt: "Illustration of a React app arranged in layers: pages, cards, interface pieces and data hooks",
    body: [
      p("SisterHood helps women who play basketball find courts, join games and meet other players. I built the first version on my own, which changes what good structure means. There is no team to agree conventions with, but there is also nobody to ask where something lives."),
      p("My goal was simple: open the project after a break and know where to go."),
      h2("Name things after the product"),
      p("Before thinking about buttons, I listed what the product is about: courts, games, players and stories. Each became a card component: `CourtCard`, `GameCard`, `PlayerCard` and `BlogCard`."),
      p("This keeps conversations with yourself short. If a game looks wrong anywhere in the app, there is one obvious file to open."),
      h2("Use a few clear layers"),
      code(`
src/
  components/
    ui/       Btn, Input, Avatar, EmptyState
    cards/    CourtCard, GameCard, PlayerCard, BlogCard
    layout/   Navbar
  hooks/      useCourts, useGames, usePlayers
  pages/      one screen per route
  constants/  colours and shared options
      `),
      p("The rule is about direction. Pages use cards, and cards use interface pieces. A button never knows what a basketball court is. When that rule holds, you can change one layer without worrying about the ones below it."),
      h2("Hide the data source behind hooks"),
      p("Pages never talk to Supabase directly. They call a hook such as `useCourts`, which uses TanStack Query for caching, loading and errors."),
      code(`
const { data: courts, isLoading } = useCourts({ type: "Full Court" });
      `),
      p("Each data hook can also return sample data when no database is configured. That let me build and test whole screens before the backend was ready, and it means anyone can run the project without setting up an account first."),
      h2("Wait for the second use"),
      p("It is tempting to build a flexible component for a future that may never arrive. I prefer to write something once, in place. If I need it again, I move it into the shared folder and give it a name."),
      p("Empty states are a good example. A page with no games and a page with no saved courts need the same thing: a short message and a next step. Once that was clear, `EmptyState` was worth having."),
      h2("What I would change next"),
      p("Several pages still share one large file. That was quick to write and is slower to navigate. The next step is one file per page, with the hooks split by subject in the same way."),
      p("I don't see that as a failure of the first version. Structure should follow the size of the project, and the clean boundaries made this an easy change to plan."),
      h2("If you are building alone"),
      list(
        "Name components after the things your users talk about.",
        "Let dependencies point in one direction.",
        "Keep data fetching out of your pages.",
        "Extract on the second use, not the first.",
        "Write down what you would change, so you remember why.",
      ),
      p("Good structure for a solo project is not the most impressive one. It is the one you still understand in three months."),
    ],
  },
  {
    slug: "learning-js-in-public",
    title: "What learning JavaScript in public taught me about shipping",
    excerpt:
      "Turning documentation into short carousel posts is a good test of what you understand, and good practice for finishing things.",
    date: "2026-12-21",
    image: "/images/blog/learning-js-in-public.jpg",
    imageAlt: "Illustration of a JavaScript snippet becoming a series of carousel slides",
    body: [
      p("Reading documentation can feel like learning. You follow each sentence, nod at the example and move on. Then you try to explain it to someone else and discover the gap."),
      p("That is why I started turning deep dives into the MDN documentation into carousel posts. A few slides, one idea, plain words. It turned out to be useful practice for building software too."),
      h2("A slide has no room to hide"),
      p("Take closures. It is easy to repeat the definition: a function remembers the variables from where it was created. It is harder to show why anyone should care."),
      code(`
function createCounter() {
  let count = 0;
  return () => ++count;
}

const next = createCounter();
next(); // 1
next(); // 2
      `),
      p("To explain this on one slide, you have to decide what matters. `count` is not global and nobody outside can change it, yet it survives between calls. If you can say that simply, you understand it. If you can't, you know what to read next."),
      h2("Small scope gets finished"),
      p("\"Explain JavaScript\" is not a post. \"Explain why this counter remembers its value\" is. The narrower version is easier to write, easier to check and more useful to the reader."),
      p("Features work the same way. \"Build payments\" can stay in progress for weeks. \"Record a cash payment and show it in today's total\" can be finished, tested and used."),
      h2("Publishing changes how you check"),
      p("Knowing that other people will read something makes you run the example one more time. You question the variable name. You look up the detail you were about to guess."),
      p("I try to bring the same habit to client work: run it, read it as a stranger would, and fix the part I was hoping nobody would notice."),
      h2("Being corrected is part of the process"),
      p("When you share what you are learning, someone may know more than you. That is the benefit, not the risk. A correction on a post costs very little. The same misunderstanding inside a live product costs much more."),
      h2("How to start"),
      list(
        "Pick one concept you used this week.",
        "Read the official documentation, not only a summary.",
        "Write the smallest example that shows it working.",
        "Explain it in words you would use with a friend.",
        "Run the code again, then publish it.",
      ),
      p("You don't need to be an expert to do this. You only need to be honest about what you know and willing to finish. Shipping asks for the same two things."),
    ],
  },
];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export function readMinutes(post: Post) {
  const words = post.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.type === "code" ? b.code : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
