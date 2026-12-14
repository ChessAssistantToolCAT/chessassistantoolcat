export type LegalPage = {
  heading: string;
  body: string[];
};

export type LegalDoc = {
  slug: string;
  label: string;
  title: string;
  pages: [LegalPage, LegalPage, LegalPage, LegalPage, LegalPage, LegalPage];
};

const updated = "14 December 2026";

export const legalDocs: LegalDoc[] = [
  {
    slug: "eula",
    label: "EULA",
    title: "End User License Agreement",
    pages: [
      {
        heading: "The license",
        body: [
          `This End User License Agreement is between you and the operator of the Chess Assistant website. It covers the website and the iOS package linked from the Download tab, ChessAssistant_v2.5.2_Chess4.10.22_ios17.ipa, version 2.5.2. It is effective ${updated}.`,
          "We grant you a personal, non-exclusive, non-transferable, revocable license to download that package from the published GitHub release and to install one copy on an iOS device you own or control, for your own use.",
          "The license is not a sale. You do not buy the software, the site, the name Chess Assistant, or any engine the software calls. If you do not agree to every page of this agreement, do not download or install the package.",
        ],
      },
      {
        heading: "What you may not do",
        body: [
          "You may not sell, rent, sublicense, or lease the package. You may not present it as your own product, or remove version names, license notices, or the statement that Stockfish is an independent engine.",
          "You may not reverse engineer the package except where a statute in your country forbids this limit. You may not use the package to build a competing installer, or to scrape, overload, or break this website.",
          "You may not share a modified build under the Chess Assistant name. A link to the public GitHub release is fine. A re-upload that pretends to be an official file is not.",
        ],
      },
      {
        heading: "Third-party software",
        body: [
          "Stockfish is free software under the GPLv3, developed by people who are not us. The Stockfish mark on this site is their icon, used to name the engine. Chess Assistant is not affiliated with the Stockfish developers.",
          "MAIA refers to published research models trained to imitate human move choice. Those models and papers have their own authors and terms. This agreement does not re-license Stockfish, MAIA, Chess.com, or Apple software.",
          "The package is an .ipa aimed at iOS 17 and Chess 4.10.22. Apple’s terms still apply to your device. GitHub’s terms still apply to the file host. If those terms conflict with a use you have in mind, theirs govern that part.",
        ],
      },
      {
        heading: "Updates and ending the license",
        body: [
          "We may replace the file linked on the Download tab, or stop linking it, without notice. A newer tag on GitHub is not automatically licensed to you until you download it under the agreement posted on that day.",
          "The license ends if you break it. When it ends, you must delete the package from your devices. Pages of the website that only explain engines may stay public. Ending the license does not erase rights that a third-party open-source license already gave you for Stockfish itself.",
          "We may also end the license if a platform, court, or law requires the download to come down. You are not owed a replacement build.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The website and the package are provided as is and as available. We do not warrant that a move shown is the best move, that a mate claim is correct in every position, that the file will install, or that it will match a future Chess app update.",
          "We do not warrant uninterrupted GitHub delivery, a particular file size, or that the SHA-256 published on the Download tab will match a copy you got from anywhere else. Check the hash if the source is unclear.",
          "To the extent the law allows, we exclude implied warranties of merchantability, fitness for a particular purpose, and non-infringement. Some places do not allow those exclusions. Then they apply only as far as they legally can.",
        ],
      },
      {
        heading: "Liability and acceptance",
        body: [
          "To the extent the law allows, we are not liable for lost games, lost accounts, device trouble, wasted time, or any indirect or consequential loss arising from the site or the package. Where a cap is required, our total liability is the amount you paid us for the package. The current file is offered at no charge, so that cap is zero.",
          "Nothing in these six pages limits liability that cannot be limited, including liability for fraud or for death or personal injury caused by negligence, where the law forbids that limit.",
          "Installing the package, or tapping Download IPA, means you have read all six pages and accept them. These pages are the whole license for the package. They do not replace the Terms of Service, which cover the website.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    label: "Terms",
    title: "Terms of Service",
    pages: [
      {
        heading: "Agreement",
        body: [
          `These Terms of Service govern your use of the Chess Assistant website. They are effective ${updated}. The End User License Agreement governs the iOS package. Privacy, the disclaimer, acceptable use, and refunds are separate pages and are part of using the site.`,
          "By opening the site you agree to these terms. If you use the Download tab, you also agree to the EULA before the file is yours to keep. If you disagree, leave the site and do not download the package.",
          "We can refuse access to the website to anyone. We do not offer user accounts, and these terms do not create a membership, a partnership, or an agency.",
        ],
      },
      {
        heading: "The website",
        body: [
          "The site has three tabs. Main explains a sample checkmate and how Stockfish and MAIA can be read side by side. FAQ answers questions about those engines. Download links one published file.",
          "Text on Main and FAQ is explanatory. It is not a promise that the iOS package behaves exactly like the sample board. The sample is a finished position, not a live engine session.",
          "We may change copy, layout, or links. A change to these terms takes effect when the page is updated. The date on page one moves with it. Continuing to use the site after that date means you accept the new terms.",
        ],
      },
      {
        heading: "The download",
        body: [
          "Download IPA points at the GitHub release asset for v2.5.2, file ChessAssistant_v2.5.2_Chess4.10.22_ios17.ipa. We do not host that file on this website. GitHub sends it.",
          "The file is about 262 MB and is built for iOS 17 and Chess 4.10.22. We do not promise it will run on another iOS version or another Chess app build. View on GitHub opens the release page in a new tab so you can see the asset where it is published.",
          "You are responsible for having the right to install software on the device you use. A failed install is not a broken term of this website.",
        ],
      },
      {
        heading: "Your conduct",
        body: [
          "You will not attack the site, probe it for other people’s data, or misstate that Chess Assistant is an official Stockfish, Chess.com, or Apple product.",
          "You will not post the site, or the package, in a way that adds malware, a different file under the same name, or a payment we did not ask for. The download on this site is free.",
          "You will follow the Acceptable Use page. Breaking it is a breach of these terms. We may remove the download link if a breach, a legal demand, or a platform rule requires it.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "The site’s writing, layout, and selection of pages are ours, except where a credit says otherwise. The Stockfish icon belongs to the Stockfish project. Piece drawings follow the Cburnett Staunton set, under CC BY-SA.",
          "You may quote a short passage with a link to the page. You may not copy the site into another product and present it as the original. Names of third parties are used to identify them, not to claim their brands.",
          "Feedback you send us may be used to change the site without owing you a fee. Do not send material you are not allowed to share.",
        ],
      },
      {
        heading: "Law and contact",
        body: [
          "These terms are governed by the laws of Queensland, Australia, without regard to conflict-of-law rules. Courts of Queensland have jurisdiction, except where a consumer law in your country gives you a right to sue at home that cannot be waived.",
          "If one sentence of these terms is held invalid, the rest stays in force. A delay in enforcing a term is not a waiver.",
          "Questions about these terms can be sent through the site operator. This page does not publish a support inbox. The GitHub release page is for the file, not a promise of personal support.",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    label: "Privacy",
    title: "Privacy Policy",
    pages: [
      {
        heading: "What this policy covers",
        body: [
          `This policy describes how the Chess Assistant website treats information. It is effective ${updated}. It covers the pages you can open here: Main, Download, FAQ, and these legal pages. It does not control GitHub, Apple, Chess.com, or your browser vendor.`,
          "The site is a public brochure plus a link. It does not ask you to create an account, and it does not have a profile, a leaderboard, or a saved game.",
          "If a later version of the site starts collecting something new, this policy will change and the date above will change with it.",
        ],
      },
      {
        heading: "What we do not collect",
        body: [
          "We do not ask for your name, email, phone number, or payment card. The download is free and the button does not pass through a checkout.",
          "We do not run a Chess Assistant account system. Nothing you do on the sample board is stored under your identity, because the board is a fixed position drawn in the page.",
          "We do not sell personal information. We do not have a list of players to sell.",
        ],
      },
      {
        heading: "The GitHub file",
        body: [
          "When you tap Download IPA, your browser leaves this site’s role and requests the file from GitHub’s release servers. GitHub, and the networks in front of it, receive the request that your browser normally sends: IP address, user agent, and the time.",
          "That request is handled under GitHub’s own privacy terms. We do not receive a copy of GitHub’s download log from that tap.",
          "The file itself is a software package. This policy does not describe what the installed app may do on your phone after you open it. Read the EULA before you install.",
        ],
      },
      {
        heading: "Logs and hosting",
        body: [
          "The host that serves these pages may keep standard server logs: IP address, the URL requested, a timestamp, and a status code. Hosts use those logs to run and secure the service.",
          "We do not use those logs to build a marketing profile. We do not attach them to an account, because there is no account.",
          "Logs are kept for as long as the host’s ordinary operations require, then dropped under the host’s schedule. We do not promise a longer or shorter window than the platform provides.",
        ],
      },
      {
        heading: "Cookies and fonts",
        body: [
          "The site loads typefaces from Google Fonts. Your browser contacts Google to fetch those files. Google’s policy applies to that request.",
          "We do not set an advertising cookie and we do not embed a third-party analytics pixel on these pages. A strictly necessary cookie may be set by the host for load balancing or security. You can block cookies in your browser. The pages are still readable if you do.",
          "Do not send us sensitive documents through a channel this site does not offer. There is no upload form here.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can stop using the site at any time. You can choose not to tap the download. You can ask your browser not to store cookies and not to load remote fonts.",
          "If a law where you live gives you a right of access, correction, or deletion, and we actually hold information about you in a host log, write to the site operator and describe the request. We will respond if the law requires it and if we can identify the record.",
          "Children should not use the download. The site is not directed at children under 16. We do not knowingly collect their information.",
        ],
      },
    ],
  },
  {
    slug: "disclaimer",
    label: "Disclaimer",
    title: "Disclaimer",
    pages: [
      {
        heading: "Not professional advice",
        body: [
          "Nothing on Chess Assistant is legal advice, financial advice, or a coaching contract. Engine comments and FAQ answers are general explanations of how a chess engine and a human-move model are usually described.",
          "A mate marker on the sample board is an illustration of one finished position. It is not a ruling from an arbiter, and it is not a guarantee about a different position in one of your games.",
          "If you need advice about a tournament rule, a school rule, or a contract, ask a qualified person. Do not rely on these pages for that.",
        ],
      },
      {
        heading: "Engines",
        body: [
          "Stockfish is an independent open-source engine. We do not write Stockfish and we do not speak for its developers. Strength claims about Stockfish are general knowledge about that project, not a benchmark we ran for you today.",
          "MAIA is a research idea: models trained to predict human moves at a chosen strength. A percentage on the sample board is part of the illustration. It is not a live probability from a model running on our server for your position.",
          "Engine output can be wrong for a position that was entered wrong, for a ruleset it was not told about, or for a search that was stopped early. Treat it as a tool, not as a referee.",
        ],
      },
      {
        heading: "No affiliation",
        body: [
          "Chess Assistant is not Chess.com, not Apple, not GitHub, not the Stockfish team, and not the MAIA authors. Marks appear so you can tell which product or paper we mean.",
          "A download hosted on GitHub is still a GitHub release asset. GitHub does not endorse the package because it is stored there.",
          "If a logo on the page is the Stockfish icon, that identifies the engine. It does not mean the engine’s developers reviewed this website.",
        ],
      },
      {
        heading: "The package",
        body: [
          "The linked .ipa is a third-party build published as release v2.5.2. We link the file that GitHub serves under that name. We do not warrant the contents of a file that does not match the SHA-256 shown on the Download tab.",
          "Installing unsigned or re-signed software can carry risk to your device. You decide whether to install. Apple may refuse a build, and a Chess app update may stop a build from matching the version it was made for.",
          "Features described by other people, including anyone on the GitHub release notes, are not promises of this website unless this website repeats them on its own pages.",
        ],
      },
      {
        heading: "Other people’s rules",
        body: [
          "Chess servers, clubs, schools, and tournament bodies have their own rules about computer help during a game. Those rules are theirs. This site does not grant you permission to break them.",
          "Using an engine while you play a person is against the rules of serious servers. You are responsible for knowing the rule that applies to the board in front of you.",
          "A ban, a forfeited game, or a closed account on someone else’s service is between you and that service. It is not a defect in this website’s pages.",
        ],
      },
      {
        heading: "Use at your own risk",
        body: [
          `You use the site and the linked file at your own risk. That is the point of this disclaimer, read with the warranty section of the EULA. Effective ${updated}.`,
          "We are not liable for decisions you make from an evaluation, a FAQ answer, or a file you installed. Where the law gives you a guarantee we cannot exclude, that guarantee still applies.",
          "If you do not accept this disclaimer, do not use the site and do not download the package.",
        ],
      },
    ],
  },
  {
    slug: "acceptable-use",
    label: "Acceptable Use",
    title: "Acceptable Use Policy",
    pages: [
      {
        heading: "Permitted use",
        body: [
          "You may read the site, use the tabs, and download the linked package for yourself under the EULA. You may discuss the engines in your own words and link to these pages.",
          "You may use the explanatory material to study how search and human-move prediction are different. That reading is what Main and FAQ are for.",
          "You may check the published file name, size, and SHA-256 against the copy you received.",
        ],
      },
      {
        heading: "Prohibited use of the site",
        body: [
          "You may not break, overload, or scan the site for a vulnerability except in a good-faith report that does not harm other visitors. You may not bypass an access control if one is added later.",
          "You may not use the site to distribute malware, phishing, or a package that is not the file we linked. You may not impersonate Chess Assistant, Stockfish, or a chess platform.",
          "You may not scrape the site in a way that degrades it for other people. Ordinary browsing and linking are fine.",
        ],
      },
      {
        heading: "Other services",
        body: [
          "You may not treat this policy as permission to violate Chess.com, another chess site, a club, or an event. Their rules still bind you when you are on their board.",
          "You may not use the Chess Assistant name to tell a tournament official that computer help has been authorized. It has not.",
          "If a platform tells you to remove software, follow that instruction. Our license does not outrank their rules on their service.",
        ],
      },
      {
        heading: "The file",
        body: [
          "You may not re-host the .ipa under a name that suggests we published a different build. If you mirror it, keep the original file name and do not add a payload.",
          "You may not charge a fee for the file we offer at no charge, and you may not wrap it in an installer that asks for payment to us. We do not take payment.",
          "You may not claim a SHA-256 we did not publish. If your copy does not match the Download tab, do not install it on our say-so.",
        ],
      },
      {
        heading: "Enforcement",
        body: [
          "If you break this policy we may remove the download link, block a client that is abusing the site, or state publicly that a mirror is not ours. We do not owe a warning when the harm is ongoing.",
          "Enforcement against the website is separate from any action a chess platform, Apple, or GitHub takes under their own rules.",
          "We may keep a host log that shows the abuse long enough to deal with it, as described in the Privacy Policy.",
        ],
      },
      {
        heading: "Reporting",
        body: [
          `If you believe a mirror is unsafe, or that a page of this site is wrong, contact the site operator and include the URL. This policy is effective ${updated}.`,
          "A report should describe what you saw. Do not include more personal information than the report needs.",
          "We may not reply to every report. A missing reply is not agreement that the report was correct.",
        ],
      },
    ],
  },
  {
    slug: "refunds",
    label: "Refunds",
    title: "Refund Policy",
    pages: [
      {
        heading: "Price",
        body: [
          `Chess Assistant does not charge for the website or for the v2.5.2 iOS package linked on the Download tab. The price is zero. This policy is effective ${updated}.`,
          "There is no subscription, no seat fee, and no in-page checkout. If a website asks you to pay Chess Assistant for this file, it is not this website.",
          "GitHub does not bill you for that public release asset on our behalf. Apple may still have your own device costs. Those are not our charges.",
        ],
      },
      {
        heading: "No payment, no refund",
        body: [
          "Because we do not take your money, there is no Chess Assistant balance to refund. A refund request for a charge we never made cannot be paid.",
          "If someone else charged you — a fake page, a marketplace listing, or a person who resold the free file — the payment went to them. Ask them, or your card issuer. We cannot reverse a charge we did not receive.",
          "Time you spent reading, downloading, or installing is not a fee and is not refundable.",
        ],
      },
      {
        heading: "The GitHub asset",
        body: [
          "The file is delivered by GitHub, not by a Chess Assistant payment processor. A failed or slow download is a transfer problem between your network and GitHub.",
          "You can tap Download IPA again. You can also open View on GitHub and take the same asset from the release page. Neither path creates a charge from us.",
          "We do not offer a paid express download, a mailed disk, or a different build for a fee.",
        ],
      },
      {
        heading: "Install trouble",
        body: [
          "If the package does not install, that does not create a refund, because there was no sale. Check that you fetched ChessAssistant_v2.5.2_Chess4.10.22_ios17.ipa and that you are on the iOS version it names.",
          "A Chess app update that no longer matches 4.10.22 is a compatibility change, not a billed defect. We are not obliged to ship a new build.",
          "Device management, signing, and Apple ID rules are yours and Apple’s. They are outside a refund.",
        ],
      },
      {
        heading: "Chargebacks and gifts",
        body: [
          "Do not open a card dispute against us for a product we did not sell. If a dispute names this site for a charge from a different merchant, we will say we received nothing.",
          "You may tell another person about the free download. You may not sell them access. If you gave someone money for this file, that gift or sale is your private deal, not ours.",
          "We will not compensate a third party who paid you.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "If a future version of the site ever has a price, that version will say so on the Download tab before you pay, and this policy will be rewritten. Until that text exists, the price remains zero.",
          "A change to this policy does not create a refund for a past visit. There is still nothing to return.",
          "The EULA’s liability cap matches this policy: where a cap must be stated, it is the amount you paid us, which is zero for the current package.",
        ],
      },
    ],
  },
];

export const legalBySlug: Record<string, LegalDoc> = Object.fromEntries(
  legalDocs.map((doc) => [doc.slug, doc]),
);
