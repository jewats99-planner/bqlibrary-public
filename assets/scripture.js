(() => {
  'use strict';

  const topics = [
    ['When I’m anxious or overwhelmed', [
      ['Philippians 4:6–7', 'Paul encourages the church at Philippi to bring its concerns to God in prayer with thanksgiving. He describes God’s peace as guarding hearts and minds in Christ.'],
      ['Matthew 6:25–34', 'In the Sermon on the Mount, Jesus points to birds and flowers as he teaches his hearers about their Father’s care and directs their attention to God’s kingdom and the needs of the present day.'],
      ['1 Peter 5:7', 'Peter writes to believers under pressure. In a section about humility and watchfulness, he invites them to entrust their worries to God because God cares for them.'],
    ], 'These passages invite us to name our worries in prayer, trust God’s care, and attend to what is in front of us today. They make room for people who are under real pressure.'],
    ['When I need hope', [
      ['Romans 15:13', 'As Paul urges believers with different backgrounds to welcome one another, he prays that God will fill them with joy and peace as they trust him and abound in hope through the Holy Spirit.'],
      ['Lamentations 3:21–23', 'In the middle of a lament over devastation, the speaker remembers God’s enduring love and mercy. Remembering God’s faithfulness gives the speaker a reason to hope amid grief.'],
      ['Psalm 42:5–11', 'The psalmist asks why he is downcast, tells God about his distress, and repeatedly calls himself to hope in God. Longing, sorrow, and hope appear together.'],
    ], 'Hope can take the form of a prayer, a deliberate act of remembering, or an appeal to God from deep discouragement. The passages place hope alongside hardship.'],
    ['When I’m sick or caring for someone who is', [
      ['James 5:13–16', 'James urges those who suffer to pray and those who are ill to call the church elders to pray and anoint them. The passage also places confession and mutual prayer within the life of the community.'],
      ['2 Corinthians 12:7–10', 'Paul describes repeatedly asking for a painful difficulty to be removed. The difficulty remains, and he learns to depend on Christ’s grace and power in weakness. Paul leaves the nature of the difficulty unspecified.'],
      ['Psalm 147:3', 'In a hymn that praises God for rebuilding Jerusalem and gathering scattered people, the psalmist describes God tending to the brokenhearted and their wounds.'],
    ], 'These passages invite prayer, communal care, and reliance on God in weakness. They leave room for suffering to continue and give no timetable for recovery.'],
    ['When I’m grieving', [
      ['Psalm 34:18', 'The psalmist speaks of God drawing near to people who are brokenhearted. The wider psalm acknowledges that those who seek God still experience troubles.'],
      ['John 11:32–36', 'When Mary and her companions weep over Lazarus’s death, Jesus is deeply moved and weeps. The scene makes space for grief within a larger story of resurrection.'],
      ['1 Thessalonians 4:13–18', 'Paul comforts believers worried about those who have died. He grounds their hope in Jesus’s death and resurrection and encourages them to comfort one another.'],
    ], 'Grief and hope can coexist. These passages show God’s nearness, Jesus sharing in sorrow, and a community encouraged to comfort people who mourn.'],
    ['When I need to forgive or ask for forgiveness', [
      ['Ephesians 4:31–32', 'In a section on how believers live together, Paul urges them to put aside bitterness and cruel speech and to practice kindness and forgiveness in light of what God has done in Christ.'],
      ['Matthew 18:21–35', 'Jesus answers Peter’s question about repeated forgiveness with a story about a servant who receives great mercy but refuses mercy to someone else. The story calls hearers to extend the mercy they have received.'],
      ['Romans 12:17–21', 'Paul urges believers to resist retaliation, pursue peace insofar as it depends on them, and respond to wrongdoing with good. His qualification recognizes that peace depends on more than one person.'],
    ], 'These passages connect forgiveness with received mercy, honest changes in conduct, and resistance to revenge. Seeking or offering forgiveness can take place alongside wise boundaries.'],
    ['When I feel uncertain about my purpose', [
      ['Ephesians 2:8–10', 'Paul links salvation with God’s gift of grace through faith and describes good works as part of the life believers are created for in Christ.'],
      ['Micah 6:8', 'In a prophetic dispute about what God requires, Micah directs attention from impressive offerings to justice, faithful kindness, and a humble walk with God.'],
      ['Colossians 3:17', 'After describing the character and shared life of believers, Paul calls them to bring their words and actions under Jesus’s name and give thanks to God.'],
    ], 'These passages point toward a purpose visible in everyday conduct: receive grace, act justly, show kindness, and bring gratitude and integrity to ordinary responsibilities.'],
    ['When I have to make a big decision', [
      ['James 1:5', 'While discussing trials and perseverance, James tells those who lack wisdom to ask God, who gives generously. The instruction concerns wisdom for facing difficulty.'],
      ['Proverbs 3:5–6', 'This wisdom teaching calls the reader to trust God wholeheartedly and acknowledge him in every course of life. It puts human judgment in the context of dependence on God.'],
      ['Romans 12:1–2', 'After describing God’s mercies, Paul calls believers to offer their lives to God. Renewed thinking helps them discern what pleases him.'],
    ], 'Ask God for wisdom, examine the assumptions shaping your judgment, and weigh choices in light of what honors him. These passages frame discernment as a practice.'],
    ['When a relationship is difficult', [
      ['1 Corinthians 13:4–7', 'In a discussion about spiritual gifts and community life, Paul describes love through qualities such as patience, kindness, and rejoicing with the truth.'],
      ['John 13:34–35', 'After washing his disciples’ feet, Jesus tells them to love one another as he has loved them. Their conduct toward one another is meant to identify them as his disciples.'],
      ['Ephesians 4:2–3', 'Paul urges the church to practice humility, gentleness, and patience as it seeks to maintain unity and peace.'],
    ], 'These passages make love concrete through patience, truthfulness, humility, and service. They offer ways to examine our own conduct while leaving room for safety and appropriate boundaries.'],
    ['When I don’t know how to pray', [
      ['Matthew 6:9–13', 'In the Sermon on the Mount, Jesus gives a model of prayer that attends to God’s name and kingdom alongside daily needs, forgiveness, and help in temptation.'],
      ['Romans 8:26–27', 'Paul describes the Spirit helping believers in their weakness when they do not know what to pray for. This encouragement comes within a discussion of suffering and hope.'],
      ['Philippians 4:6', 'Paul encourages the congregation to bring its specific concerns to God with prayer and thanksgiving.'],
    ], 'Begin simply with what is in front of you: honor God, name a need, ask for help, or give thanks. Paul’s words also make room for moments when you struggle to find words.'],
    ['When I’m worried about money or provision', [
      ['Matthew 6:19–24', 'Jesus speaks about where people place their treasure and what commands their loyalty. He warns against treating wealth as a rival master to God.'],
      ['1 Timothy 6:6–10', 'The letter pairs godliness with contentment and warns that the desire to get rich and the love of money can lead people into harm.'],
      ['Proverbs 21:5', 'This proverb contrasts careful planning with haste. It offers a wisdom principle about diligence and the consequences of rushing.'],
    ], 'Together these passages invite a look at what controls your choices, what you consider enough, and how you plan. They offer principles for stewardship without guaranteeing a financial outcome.'],
    ['What does the Bible say about divorce?', [
      ['Matthew 19:3–9', 'Some Pharisees test Jesus by asking whether a man may divorce his wife for any reason. Jesus points back to the creation account and the bond of marriage. When they ask about Moses, Jesus explains why Moses permitted divorce and contrasts that permission with the picture of marriage he has just described.'],
      ['Deuteronomy 24:1–4', 'This law addresses a particular case in ancient Israel. A woman’s first husband cannot remarry her after she has married another man and that second marriage has ended. The passage regulates that situation and provides background for the question about Moses in Matthew 19.'],
      ['1 Corinthians 7:10–16', 'Paul writes to the church in Corinth about separation and marriages in which one spouse is a believer and the other is not. He encourages spouses to remain together when willing and addresses what happens when an unbelieving spouse chooses to leave.'],
    ], 'Start with the question Jesus is answering, then read the law his questioners bring up. Paul addresses a different situation in a particular church. Together the passages show why it matters to read each teaching in context. Christians differ on how some of these passages apply to divorce and remarriage. If the question is personal, consider talking with a trusted pastor or counselor who understands your situation.'],
    ["Why does God allow suffering?", [
      ["Romans 8:18–25", "Paul describes creation groaning under suffering while awaiting renewal. His words place present pain alongside future hope."],
      ["John 9:1–3", "The disciples assume blindness must be punishment for sin. Jesus challenges that assumption in this particular encounter."],
      ["2 Corinthians 4:16–18", "Paul writes from experience of affliction and contrasts present troubles with God's lasting promises."],
    ], "These passages do not explain every hardship. They challenge easy blame, acknowledge suffering, and invite reflection on hope."],
    ["What does it mean to be saved?", [
      ["Ephesians 2:8–10", "Paul describes salvation as God's gracious gift received through faith, followed by a life of good works."],
      ["John 3:16–18", "In the account of Jesus and Nicodemus, God's love and the invitation to believe in his Son are central."],
      ["Romans 10:9–13", "Paul speaks of confessing Jesus as Lord, believing in his resurrection, and calling upon the Lord."],
    ], "These passages introduce grace, faith, and response to Christ. Read their surrounding chapters; Christians differ on some details of salvation."],
    ["How can I know God loves me?", [
      ["Romans 5:6–8", "Paul points to Christ's death for sinners as a demonstration of God's love."],
      ["1 John 4:9–10", "John says God initiated love by sending his Son, then calls believers to love one another."],
      ["Psalm 103:8–13", "The psalm praises God's compassion and mercy, using the image of a caring father."],
    ], "These writers point to God's actions and character rather than relying only on how loved we feel."],
    ["What should I do when I struggle with doubt?", [
      ["Mark 9:20–24", "A father asks Jesus for help while admitting that he struggles to believe."],
      ["John 20:24–29", "Thomas seeks evidence of the resurrection; his encounter with Jesus leads to a confession of faith."],
      ["James 1:5–8", "James encourages believers facing trials to ask God for wisdom and to seek steadiness."],
    ], "Doubt can take different forms. These accounts invite honest reflection without assuming that every question has the same cause."],
    ["How can I resist temptation?", [
      ["1 Corinthians 10:12–13", "Paul cautions against overconfidence and speaks of God's faithfulness amid temptation."],
      ["James 1:12–15", "James traces how desire can grow into wrongdoing and distinguishes temptation from God's character."],
      ["Matthew 4:1–11", "Jesus responds to temptation in the wilderness through obedience and Scripture."],
    ], "Consider the roles of humility, desire, and Scripture. Read each passage in context rather than expecting an effortless formula."],
    ["What does the Bible say about anger?", [
      ["James 1:19–20", "James urges his readers to listen quickly, speak slowly, and be slow to anger."],
      ["Ephesians 4:25–32", "Paul warns against harmful responses to anger and calls the church toward kindness and forgiveness."],
      ["Proverbs 15:1", "This proverb contrasts gentle speech with words that intensify conflict."],
    ], "The passages focus on how anger shapes words and actions, not merely on whether someone feels angry."],
    ["What does it mean to love my neighbor?", [
      ["Luke 10:25–37", "Jesus tells the parable of the Good Samaritan in response to a question about who is a neighbor."],
      ["Mark 12:28–34", "Jesus identifies love for God and neighbor as central commandments."],
      ["1 John 3:16–18", "John says love should be shown in practical actions, especially toward people in need."],
    ], "These passages invite us to examine how love becomes mercy, service, and concrete care."],
    ["What does the Bible say about judging others?", [
      ["Matthew 7:1–5", "Jesus warns against hypocritical judgment and calls for self-examination."],
      ["John 7:24", "Jesus tells his listeners not to judge merely by appearances but to judge rightly."],
      ["Romans 14:1–13", "Paul addresses disputes among believers and warns against contempt and condemnation."],
    ], "Read these texts together to distinguish unfair condemnation from thoughtful discernment."],
    ["How can I recognize false teaching?", [
      ["Acts 17:10–12", "The Bereans examine the Scriptures to test what Paul teaches."],
      ["1 John 4:1–6", "John urges believers to test spiritual claims, focusing on what they confess about Jesus Christ."],
      ["2 Timothy 3:14–17", "Timothy is encouraged to continue in Scripture, which equips believers for teaching and correction."],
    ], "These passages encourage careful examination and familiarity with Scripture, rather than uncritical acceptance of any speaker."],
    ["What does the Bible teach about life after death?", [
      ["John 11:25–26", "While Martha mourns Lazarus, Jesus speaks of himself as the resurrection and the life."],
      ["1 Corinthians 15:20–26", "Paul connects Jesus's resurrection with the promised resurrection of those who belong to him."],
      ["Revelation 21:1–5", "John describes God's renewed creation and the end of death, mourning, and pain."],
    ], "These are starting points for exploring resurrection and God's promised renewal, not an exhaustive account of the afterlife."],
  ];

  const get = id => document.getElementById(id);
  const topic = get('studyTopic');
  const passages = get('studyPassages');

  const groups = [
    ["Life's Questions", [0,1,2,3,4,5,6,7,8,9,10,11,14,15,16,17]],
    ["Understanding the Christian Faith", [12,13,18,19,20]],
  ];
  for (const [label, indices] of groups) {
    const group = document.createElement('optgroup');
    group.label = label;
    for (const index of indices) group.appendChild(new Option(topics[index][0], String(index)));
    topic.appendChild(group);
  }
  topic.addEventListener('change', () => {
    const study = topic.value === '' ? null : topics[topic.value];
    get('preparedStudy').classList.toggle('hidden', !study);
    passages.replaceChildren();
    get('studyHeading').textContent = study ? study[0] : '';
    get('studySummary').textContent = study ? study[2] : '';

    if (!study) {
      get('studyStatus').textContent = 'Choose a topic to begin.';
      return;
    }

    for (const [reference, explanation] of study[1]) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const url = new URL('https://www.biblegateway.com/passage/');
      url.searchParams.set('search', reference.replace('–', '-'));
      link.href = url.href;
      link.textContent = reference;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', reference + ' on Bible Gateway (opens in a new tab)');
      const note = document.createElement('p');
      note.textContent = explanation;
      item.append(link, note);
      passages.append(item);
    }
    get('studyStatus').textContent = 'Three passages are ready to read.';
  });
})();
