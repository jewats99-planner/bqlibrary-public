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
  ];

  const get = id => document.getElementById(id);
  const topic = get('studyTopic');
  const passages = get('studyPassages');

  topics.forEach(([name], index) => topic.add(new Option(name, String(index))));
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
