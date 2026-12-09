---
title: "The Domain Before the Software: Dines Bjørner"
author: franchb
pubDatetime: 2026-12-09T08:00:00Z
featured: false
draft: false
tags:
  - formal-methods
  - history
  - software-engineering
  - personal
description: "Meeting Dines Bjørner, and the order he has argued for since Vienna: describe the domain, then the requirements, and only then the software."
---

I met [Dines Bjørner](https://en.wikipedia.org/wiki/Dines_Bj%C3%B8rner). I want the opening of this essay to be that meeting.

<!-- [TODO Ilya: add your own memory of the meeting: when, what event, what he said] -->

> **[TODO Ilya: add your own memory of the meeting: when, what event, what he said]**
>
> When it was, which event it belonged to, and what he said. Those three things are missing on purpose.

<figure>

![Ilya Rusin with Dines Bjørner](../../assets/images/dines-bjorner/ilya-rusin-with-dines-bjorner.jpg)

<figcaption>With Dines Bjørner.</figcaption>
</figure>

Until that note is a paragraph, this essay does not guess at them. No date, no name of a meeting, no quotation. What I can write is why meeting him mattered before I had a story to tell about it, and why his work is the part of formal methods I keep skipping in the tools I actually build.

He was born in Odense on 4 October 1937. He took an MSc in electronics engineering from the Technical University of Denmark in 1962 and a PhD in computer science there in 1969. He joined IBM in March 1962 and stayed until 31 August 1975: Stockholm, San Jose, Menlo Park, then the Vienna Laboratory from 1973 to 1975, in those years directed by Heinz Zemanek. After IBM he was a guest professor at the University of Copenhagen for the academic year 1975–76, and from 1 September 1976 until 30 March 2007 he was professor of computing science at DTU. The dates are the ones on [his DTU biography](https://www.imm.dtu.dk/~dibj/node8.html) and [his formal CV](https://www.imm.dtu.dk/~dibj/biography/biography.html). I am not decorating them.

## A language, then a method

The Vienna Laboratory already had a formal semantics of PL/I. Through the 1960s the group around Peter Lucas, Hans Bekić, and Kurt Walk had been writing operational definitions in the Vienna Definition Language. Bjørner's CV puts him at the laboratory from 1973 to 1975, so the 1972 turn belongs to the group already there. At the end of 1972, on the usual history of VDM, the Vienna group took up a different problem: how to develop a compiler systematically from a language definition. That history calls the approach the Vienna Development Method, and the specification language Meta-IV. Meta-IV was used for major portions of PL/I. Where VDL was operational, Meta-IV was denotational in spirit. The account I am following for the 1972 date, and for the later split into schools, is the [Wikipedia page for VDM](https://en.wikipedia.org/wiki/Vienna_Development_Method).

His own pages name the people. The biography says that at Vienna he worked with Lucas, Bekić, Walk, and Cliff Jones on a denotational-style description of PL/I, and with those colleagues on conceiving VDM. The CV's line for the PL/I semantics names Lucas, Jones, Wolfgang Henhapl, and Bekić, and its line for the research and development of VDM names Lucas, Jones, and Bekić. [Bjørner and Klaus Havelund's 2014 essay](https://doi.org/10.1007/978-3-319-06410-9_4) lists, in its bibliography, IBM Vienna Technical Report 25.139, _A Formal Definition of a PL/I Subset_, 20 September 1974, with Bekić, Bjørner, Henhapl, Jones, and Lucas as the authors. I have not read the report. I am using the citation they print, and the two DTU pages, which agree on the cast if not on every billing.

In 1978 Bjørner and Jones edited [_The Vienna Development Method: The Meta-Language_](https://doi.org/10.1007/3-540-08766-4), Lecture Notes in Computer Science, volume 61. Lucas writes the early history of formalizing programming languages. Bjørner writes a long tutorial in the meta-language. Jones writes the reference manual. A later chapter of Bjørner's treats a PL/I-like fragment as an exercise in abstraction. Meta-IV is the name on that book. The language afterwards settled into VDM-SL. An ISO standard for it was issued in 1996.

The method is model-based. A specification describes a system by an abstract state, built from numbers, sets, maps, sequences, and records, and by operations on that state. Development then proceeds by stepwise refinement: the state and the operations are made more concrete, and at the end of the chain there is a program. Two schools came out of the same Vienna work, and they do not write the operations the same way. The English school, which Jones carried, specifies an operation implicitly, by a precondition and a postcondition on the state it may read or write. The Danish school, associated with Bjørner and with the 1982 book he and Jones published as _Formal Specification and Software Development_, more often gives an explicit constructive definition. Both are VDM. The compiler work that follows is the Danish line, and it is the line that produced the first European validated Ada compiler.

I am compressing a literature into a paragraph. The reason to keep the split visible is that "precondition and postcondition" is Jones's way of being abstract. Bjørner's way, in those years, was a definition you could read as a calculation over sets and maps. Refinement is common to both.

## Compilers, with the proofs left unwritten

In the spring of 1979 Christian Gram, his colleague at DTU, proposed an institute that would try formal methods on software someone meant to ship. They took the idea to the Danish Academy for Technical Sciences. Dansk Datamatik Center was formed in September 1979, in Lyngby, with ten Danish IT companies and laboratories as paying members. Bjørner's CV dates his role as science advisor from September 1979 to December 1989. The biography of those years calls him chief scientist. The centre closed in 1989. The history I am using for the institution is the chapter Bjørner wrote with Gram, Ole N. Oest, and Leif Rystrøm, ["Dansk Datamatik Center"](https://doi.org/10.1007/978-3-642-23315-9_39), and the [Wikipedia article](https://en.wikipedia.org/wiki/Dansk_Datamatik_Center) that follows the same record.

Two languages dominated the first projects. CHILL, the CCITT high-level language for telecommunication switches, and Ada.

CHILL began in 1978, before the centre existed, at the request of Teleteknisk Forskningslaboratorium. Bjørner, Hans Bruun, and students at DTU wrote a denotational description. It was finished at DDC in 1980 and 1981. A compiler for the full language was built around the same years, much of that work by Peter Haff and Søren Prehn, and the compiler was made public. Bjørner's history of the centre tells a small story about what the description was for. Bruun, working through the text with the CCITT group, found an identifier-scope rule which, if removed, would shorten the definition by some twenty percent. The group removed it. The Wikipedia history of DDC, following the sources it cites, records another judgment from the same period. Remi Bourgonjon of Philips, convener of the CCITT implementors' forum, thought the formal definition too complicated, and too late to help the people who had to write compilers. One claim is about what a description can find. The other is about whether it arrived in time to be used. I am leaving both on the page.

Ada, on his biography, runs from 1980 to 1984. In 1980 a team of MSc students at DTU had written a formal definition of Ada and of its execution model. That specification became the base of the compiler. A consortium of DDC, Christian Rovsing, and Olivetti won a Commission of the European Communities contract to build a European compiler and runtime, against a French–German bid. The machines they had to host on were small: the published history of the project gives a budget of 80 kilobytes of code and 110 kilobytes of data. The compiler was therefore a sequence of passes, six in the front end alone, with the trees between passes written out to files. The centre's own historical paper counts nine passes for the compiler as a whole. A front end of six and a compiler of nine can be the same compiler. I have not seen the source listing, so I will stop at the two published counts.

The methodological hope of VDM is a demonstration that each refinement implements the specification it came from. What the centre's history says they did is narrower. Formal specifications of the phases, the stages, and the steps. No formal proof of correctness. Bjørner and Havelund, looking back in 2014, describe the same development as roughly eight steps of refinement: two steps of domain description of Ada, four steps of requirements on the compiler, two steps of design, and then the code. They write that no real attempt was made to express, let alone prove, the relationship between those steps. They also write that for the first ten years of the 1984 product, corrective maintenance ran to less than one man-month a year.

The compiler was validated on VAX/VMS in September 1984. It was the first European Ada compiler to pass United States Department of Defense validation. About forty-four person-years had gone into it. In 1985 the product moved into a company, DDC International, and then to DDC-I in the United States. His pages name Hans Bruun, Ole N. Oest, and Søren Prehn as the colleagues the compiler depended on. Oest managed the Ada work.

A validation shows that a compiler met a suite and then lived in the field. A proof that each refinement implements the one before it is a separate document. The people who did the work say that document was not written. Bjørner still tells the story as an argument for writing the specifications. He tells it while saying the proofs were not done. That combination is the part I trust.

## RAISE, a project before it was a language

Used on CHILL and on Ada, VDM showed what it did not have: a workable treatment of concurrency, a module system, a semantics one could base reasoning on, and tools. In 1983 the centre ran a Formal Methods Appraisal and wrote down requirements on a successor. RAISE, Rigorous Approach to Industrial Software Engineering, was that successor, funded by the Commission under the ESPRIT programme, with British and Danish industrial partners. The [RAISE tools site](https://raisetools.github.io/) names the original effort as ESPRIT project 315 and the follow-on, LaCoS (Large-scale Correct Systems), as ESPRIT 5383, and it calls Bjørner the founder of those projects. His CV says he initialised RAISE with Søren Prehn, and LaCoS with Prehn as well.

The end year of the first project is not the same on every page he has signed. The DTU biography dates RAISE to 1985–1989 and says Prehn and Chris George headed it. The manual of the RAISE Specification Language, [_The RAISE Specification Language_](https://raisetools.github.io/material/documentation/raise-language.pdf), says the ESPRIT project ran from 1985 through 1990. I am not going to collapse a one-year disagreement into a single confident date. LaCoS, after DDC closed and the work moved to the software house CRI, carried RAISE through 1990–1995. That span is the one the tools site and the DDC history both give.

RSL is the language. It keeps the model-oriented style of VDM, an abstract state of sets and maps, and it adds algebraic specification, a module system, and concurrency in the manner of CSP. It was meant to be wide-spectrum: the same language from an abstract description down to a level just above code. The method is the advice for refining one RSL text into another. The tools are the part the Vienna work had not had. The tools site's list of the core people includes Bjørner, Prehn, George, and Havelund, and a longer roll of colleagues at DDC and at the British partners. George is the person the 2014 essay is dedicated to. Havelund is its second author. Bjørner set RAISE in motion. The language is the work of that group.

His CV also lists ProCoS, Provably Correct Systems, with Tony Hoare, Hans Langmaack, and Ernst-Rüdiger Olderog among the people involved. I am leaving the dates of ProCoS out. The public summaries do not agree on the final year, and I do not need the year to say that the ESPRIT period was more than one project.

## Macau, and a symposium that outgrew one method

On 2 July 1992 he became the founding director of the United Nations University's International Institute for Software Technology, UNU-IIST, in Macau. His CV ends the directorship on 1 July 1997. The [Formal Methods Europe fellowship citation](https://www.fmeurope.org/2021/11/24/fme-fellowship-awarded-to-prof.-dines-bj%C3%B8rner/), written when FME elected him a Fellow in 2021, describes the institute as a place that taught formal methods to fellows from developing countries and sent that practice home with them. His biography describes the same years as research together with joint projects in a long list of countries. China, Vietnam, the Philippines, and Mongolia are on that list. The biography names countries. It does not, on that page, name the individual systems. I am stopping at the countries.

He had co-founded VDM-Europe in 1987. In 1991 the symposium became [Formal Methods Europe](https://www.fmeurope.org/). His biography says he was the person who moved it across. The fellowship citation is content to call him a co-founder of the precursor. The shared fact is enough: VDM-Europe is the organization that became FME, and he was there at the start. FME still runs the FM symposium. In 1999 he was general chair of the first World Congress on Formal Methods, FM'99, in Toulouse. In 2003 he instigated ForTIA, the Formal Techniques Industry Association, under FME, an attempt to give companies a room in the same conversation. The 2021 citation then lists the work I have been walking through: VDM and Meta-IV, RAISE, the CHILL and Ada developments, UNU-IIST, and, last, the discipline he says he founded after them, domain science and engineering.

## Domain, requirements, software

**The order is the part I keep.**

Volume 3 of _Software Engineering_ states it as a maxim. Before software can be designed, its requirements must be well understood, and before the requirements can be expressed properly, the domain of the application must be well understood. He calls the three phases a triptych. A domain description says what the world of the application is, with no reference yet to a system anyone wants built. A requirements prescription says what the software is expected to do, and it is derived from the domain description. Software design says how executions proceed.

The three volumes are [_Abstraction and Modelling_](https://doi.org/10.1007/3-540-31288-9), [_Specification of Systems and Languages_](https://doi.org/10.1007/978-3-540-33193-3), and [_Domains, Requirements, and Software Design_](https://doi.org/10.1007/3-540-33653-2), Springer, in the EATCS series Texts in Theoretical Computer Science. The first hardcover is dated December 2005. The other two are 2006. His biography says that three courses he built at DTU in the 1980s are what the volumes later became. I have not taught from them. I am using the maxim, and his one-sentence definition of the triptych on the DTU site: domain science and engineering, requirements engineering, and software design, related mathematically as well as technically.

In 2021 Springer published [_Domain Science and Engineering: A Foundation for Software Development_](https://doi.org/10.1007/978-3-030-73484-8). The maxim is there again, in his later wording: before software can be designed we must understand its requirements, and before requirements can be prescribed we must analyse and describe the domain the software is for. A domain, in that book, is "a rationally describable discrete dynamics segment of human activity, of natural and man-made artefacts." The examples he gives are transport, ports, manufacturing, trade, healthcare, urban planning. The descriptions, the requirements prescriptions, and the design specifications are to be treated as mathematical quantities. The [requirements chapter](https://doi.org/10.1007/978-3-030-73484-8_9) says how one approach derives the prescriptions from the descriptions: systematically, and, of course, not automatically.

That last clause is the one I had been reading past.

## Forty years, and an answer he does not like

At FM 2014 in Singapore, Bjørner and Havelund gave a paper whose title is almost a sigh: ["40 Years of Formal Methods: Some Obstacles and Some Possibilities?"](https://havelund.com/Publications/40fm.pdf) There is a [publisher's version](https://doi.org/10.1007/978-3-319-06410-9_4) and [another PDF copy](https://gwern.net/doc/math/2014-bjorner.pdf). I have read the copy on Havelund's site.

They define a method as a set of principles for selecting and applying techniques and tools, and a formal method as one whose techniques and tools can be explained in mathematics. If the method includes a specification language, that language needs a formal syntax, a formal semantics, and a formal proof system. They separate specification-oriented methods, VDM, Z, and RAISE/RSL among them, from analysis-oriented ones, Alloy, Event-B, and the provers and model checkers. They ask whether formal methods for software development, in that sense, have been successful.

Their answer is "regretfully, no."

They give eight obstacles, overlapping on purpose. A history-of-science obstacle: too little research and teaching, because people do not yet believe the methods scale. Tools that are not yet at industrial scale, and that were late because the early researchers did not think tools indispensable. An intra-departmental obstacle, departments that do not teach the subject as mathematics. A not-invented-here obstacle. Supply and demand: too few customers asking for software whose correctness is an obligation, and too few graduates trained to answer. A slide in professionalism, foundational courses crowded out by whatever is current. Engineering tools, version control and configuration, that have no notion of a refinement. And an education gap: the new graduate is often the only person in the room who wanted a specification. The sentence they come back to is about tools. A main reason the methods are not picked up, they write, is the lack of scalable, practical tool support.

The forward half of the paper is the part that meets the work I do now. They observe that programmers seldom write specifications at all, and that when they do, the specifications are seldom checked against the code. They see two trends. Verification was moving onto ordinary programming languages: they name Frama-C, VeriFast, VCC, Dafny, model checkers for Java and C, and the older provers Coq, Isabelle, PVS, and ACL2. Programming languages, meanwhile, were growing the data structures of the model-based specifications, sets and maps and comprehensions, and some of them were growing preconditions, postconditions, and invariants. They hoped for a point where specification, programming, and verification happen in one language. On the same pages they say that testing would remain the practical way to check a real-sized application. The hope is a cheaper specification. It is also a test suite that stays.

TLA+ is on their map, in the survey of notations and in a 2003 journal issue Bjørner edited that included it alongside Z, VDM, RAISE, and others. [Temporal Logic of Actions](https://lamport.azurewebsites.net/tla/tla.html) is Leslie Lamport's logic and language for specifying a system as a state machine, a concurrent one in particular, and for checking properties of its executions. I am not folding it into the Danish school. I need the name in the next section for a reason of my own.

## What I want a generated specification to be

I write Go. A good part of the recent work has been about how an assistant can know a library without my pasting the manual into every chat. [fp-go-skill](https://github.com/franchb/fp-go-skill) is one attempt. The file that is always in context is a short account of the types, the conventions, and the laws. The long documents stay out until something asks for them. This month I have also been doing Advent of Code 2026 in [Lean 4](https://lean-lang.org/). The part of those puzzles I want to keep is the statement. A count that is unique in the sample input can stop being unique when one line changes, and the statement is what tells me the program then has nothing left to say.

Nothing in the papers above is about language models. The connection is mine.

Bjørner's order puts a domain description first. That description is not a feature list. It does not mention the system I wish I had. The requirements come second, derived from the description, systematically, and not automatically. The design comes third. When I ask a model for a specification, I almost always hand it the feature. What comes back has the shape of a specification: types, a precondition, a little prose that sounds like a postcondition. It is a requirements document for a system I have already half imagined, written by something that is glad to be automatic. "Of course not automatically" is the clause in the 2021 chapter I had been treating as a courtesy.

The 2014 hope was that specification would get cheaper because a programming language could express it, and because the tools would sit in the editor. Lean is one place that hope arrived for me. A contract in an ordinary language is another. Specification did get cheaper. A model will draft one before lunch. A cheap specification and a domain description are different documents. A fluent specification of the feature I asked for can be silent on the domain the feature has to live in: which quantities are conserved, which states cannot occur, which older program already defines the words. The model will fill the silence with something plausible. Plausible was never the property VDM was for.

So the use I can make of him, this year, is stubborn and small.

When the claim is a function, a parser, a puzzle, I want it in Lean, where the statement is a type and the type can fail. That sits in the family of proof assistants Bjørner and Havelund already listed in 2014. They named Coq. I am writing Lean.

When the system is concurrent, the state machine is the object. The method on their map, and on Lamport's, whose subject that is, is TLA+. I have not published a TLA+ specification from this blog. Naming it is how I avoid quietly offering a Go program and calling it a model.

When I am teaching an agent a library, the skill file has to be a domain description of that library. The types that exist. The laws that hold. The tools the skill is allowed to touch. A prompt that says only what I want built next is the second panel of the triptych, and the first panel is blank. The agent will write the blank in anyway.

And when I do not have the domain description, the honest output is the gap, written down, in the same way this essay still has a gap at the top. I met him. I have not yet written when, or what he said. The method he has spent the decades since Vienna on is, among other things, a discipline for noticing that a description is missing, and for refusing to start the next phase as though it were already there.

## Sources and further reading

1. [Dines Bjørner, biography, DTU](https://www.imm.dtu.dk/~dibj/node8.html). Birth, degrees, the IBM years, the Copenhagen guest year, the DTU chair, DDC, CHILL, Ada, RAISE, VDM-Europe, and UNU-IIST.
2. [Dines Bjørner, formal CV, DTU](https://www.imm.dtu.dk/~dibj/biography/biography.html). The employment dates used above, including Vienna 1973–1975, DTU from 1 September 1976 to 30 March 2007, DDC through December 1989, and UNU-IIST from 2 July 1992 to 1 July 1997. The page is his, and it predates the 2021 fellowship.
3. [Vienna Development Method, Wikipedia](https://en.wikipedia.org/wiki/Vienna_Development_Method). VDL and Meta-IV, the English and Danish schools, and the 1996 ISO standard for VDM-SL.
4. [Dines Bjørner and Cliff B. Jones, eds., _The Vienna Development Method: The Meta-Language_, LNCS 61, Springer, 1978](https://doi.org/10.1007/3-540-08766-4).
5. [Dines Bjørner, Christian Gram, Ole N. Oest, and Leif Rystrøm, "Dansk Datamatik Center"](https://doi.org/10.1007/978-3-642-23315-9_39), in _History of Nordic Computing 3_, Springer, 2011. CHILL, the Ada development, the absence of formal proofs, and RAISE.
6. [Dansk Datamatik Center, Wikipedia](https://en.wikipedia.org/wiki/Dansk_Datamatik_Center). The September 1984 VAX/VMS validation, the pass structure, the memory budget, and Bourgonjon's objection to the CHILL definition.
7. [RAISE: the specification language, method, and tools](https://raisetools.github.io/). ESPRIT 315 and LaCoS, and the people who built them.
8. [_The RAISE Specification Language_, the language manual](https://raisetools.github.io/material/documentation/raise-language.pdf). Dates the ESPRIT project 1985 through 1990.
9. [FME Fellowship awarded to Dines Bjørner, 24 November 2021](https://www.fmeurope.org/2021/11/24/fme-fellowship-awarded-to-prof.-dines-bj%C3%B8rner/).
10. [Formal Methods Europe](https://www.fmeurope.org/), and its [Wikipedia page](https://en.wikipedia.org/wiki/Formal_Methods_Europe) for ForTIA, which he instigated in 2003.
11. Dines Bjørner, _Software Engineering_, three volumes, Springer, EATCS Texts in Theoretical Computer Science: [1, _Abstraction and Modelling_](https://doi.org/10.1007/3-540-31288-9) (hardcover 2005), [2, _Specification of Systems and Languages_](https://doi.org/10.1007/978-3-540-33193-3) (2006), [3, _Domains, Requirements, and Software Design_](https://doi.org/10.1007/3-540-33653-2) (2006). The maxim quoted above is the one printed with volume 3.
12. [Dines Bjørner, _Domain Science and Engineering: A Foundation for Software Development_, Springer, 2021](https://doi.org/10.1007/978-3-030-73484-8). The requirements chapter, on deriving prescriptions from descriptions "systematically, but, of course, not automatically," is [here](https://doi.org/10.1007/978-3-030-73484-8_9).
13. Dines Bjørner and Klaus Havelund, "40 Years of Formal Methods: Some Obstacles and Some Possibilities?", in _FM 2014: Formal Methods_, LNCS 8442, Springer, 2014, pp. 42–61. [Publisher's version](https://doi.org/10.1007/978-3-319-06410-9_4). [PDF on Havelund's site](https://havelund.com/Publications/40fm.pdf), which is the copy I read. [PDF copy at gwern.net](https://gwern.net/doc/math/2014-bjorner.pdf).
14. [Leslie Lamport, TLA+](https://lamport.azurewebsites.net/tla/tla.html).
15. [fp-go-skill](https://github.com/franchb/fp-go-skill), the skill plugin discussed in the last section, and [Lean](https://lean-lang.org/), the proof assistant used for this month's Advent of Code posts.
