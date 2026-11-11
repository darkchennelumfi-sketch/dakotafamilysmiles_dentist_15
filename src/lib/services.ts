import { z } from "zod";

export const stepSchema = z.object({
  title: z.string(),
  body: z.string(),
});

export const faqSchema = z.object({
  q: z.string(),
  a: z.string(),
});

export const treatmentSchema = z.object({
  slug: z.string(),
  name: z.string(),
  short: z.string(),
  intro: z.string(),
  helps: z.array(z.string()),
  benefits: z.array(z.string()),
  steps: z.array(stepSchema),
  faqs: z.array(faqSchema),
});

export const categorySchema = z.object({
  slug: z.string(),
  name: z.string(),
  index: z.string(),
  tagline: z.string(),
  description: z.string(),
  tone: z.enum(["sage", "clay", "gold", "pine"]),
  icon: z.enum(["sparkles", "scan", "heart", "shield"]),
  treatments: z.array(treatmentSchema),
});

export type Treatment = z.infer<typeof treatmentSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Faq = z.infer<typeof faqSchema>;

export const categories: Category[] = categorySchema.array().parse([
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    index: "01",
    tagline: "Refinements that still look like you.",
    description:
      "Cosmetic dentistry is about proportion, not perfection. These treatments refine colour, shape and symmetry while keeping your face and your natural smile in view.",
    tone: "clay",
    icon: "sparkles",
    treatments: [
      {
        slug: "dental-bonding",
        name: "Dental Bonding",
        short: "Tooth-coloured resin that repairs chips, gaps and worn edges.",
        intro:
          "Dental bonding uses a tooth-coloured composite resin to rebuild small imperfections on the surface of a tooth. The resin is shaped directly on the tooth, then cured and polished so it blends with the surrounding enamel.",
        helps: ["Chipped edges", "Small gaps", "Worn or uneven edges", "Minor discolouration"],
        benefits: [
          "Conservative — little to no healthy tooth structure is removed",
          "Often completed in a single visit",
          "Shade-matched to the surrounding teeth",
        ],
        steps: [
          {
            title: "Shade and prepare",
            body: "We choose a resin shade close to your enamel and prepare the surface so the composite can bond cleanly.",
          },
          {
            title: "Sculpt the repair",
            body: "The composite is applied in thin layers and shaped to restore the tooth's outline and bite.",
          },
          {
            title: "Cure and polish",
            body: "A curing light sets the resin, then we polish the surface so it sits smoothly against the tooth.",
          },
        ],
        faqs: [
          {
            q: "Does bonding hurt?",
            a: "Bonding is limited to the tooth surface, so most visits do not require anaesthetic. If you are sensitive, tell the team and we will adjust the approach.",
          },
          {
            q: "How long does bonding last?",
            a: "With good home care and regular dental visits, bonding can serve for several years. It may stain or chip over time and can be repaired or replaced.",
          },
        ],
      },
      {
        slug: "dental-veneers",
        name: "Dental Veneers",
        short: "Fine shells that refine the shape, colour and balance of front teeth.",
        intro:
          "Veneers are thin, custom-made shells that cover the front surface of teeth. They can refine the shape, colour and apparent alignment of the smile while keeping the result proportionate to your face.",
        helps: ["Tooth colour", "Uneven shape", "Small gaps", "Worn front edges"],
        benefits: [
          "Designed around your facial proportions",
          "A durable, stain-resistant surface",
          "Can bring several front-teeth concerns into one plan",
        ],
        steps: [
          {
            title: "Consultation and design",
            body: "We talk through what you notice about your smile and use photographs and measurements to plan the proportions.",
          },
          {
            title: "Prepare the teeth",
            body: "A small amount of enamel is usually reshaped so the veneer sits flush with the tooth.",
          },
          {
            title: "Place the veneers",
            body: "Each veneer is checked for fit and colour, bonded into place, then polished.",
          },
        ],
        faqs: [
          {
            q: "Will veneers look natural?",
            a: "Veneers are shaped and shaded to sit in proportion with your face and the teeth around them. We plan the result from your natural smile rather than a single template.",
          },
          {
            q: "Are veneers permanent?",
            a: "Veneers are a long-term restoration and usually involve reshaping some enamel. We explain that commitment clearly before treatment begins.",
          },
        ],
      },
      {
        slug: "smile-makeovers",
        name: "Smile Makeovers",
        short: "A coordinated plan that brings several treatments into balance.",
        intro:
          "A smile makeover is not one procedure — it is a plan. We look at colour, shape, spacing and bite together, then sequence the treatments that will make the most meaningful difference for you.",
        helps: ["Several cosmetic concerns", "Colour and shape together", "Smile proportion", "A refresh later in life"],
        benefits: [
          "One considered plan instead of disconnected appointments",
          "Sequenced around your priorities and comfort",
          "Combines cosmetic treatments only where they add value",
        ],
        steps: [
          {
            title: "Start with the whole picture",
            body: "We listen to what you would change if you could, then examine the teeth, gums and bite.",
          },
          {
            title: "Build the plan",
            body: "We set out options, timing and the role each treatment would play in the result.",
          },
          {
            title: "Treat in stages",
            body: "Care is delivered in a sensible order, with check-ins along the way.",
          },
        ],
        faqs: [
          {
            q: "Do I have to do everything at once?",
            a: "No. A makeover plan can be phased around your budget and schedule. Some patients begin with one priority area and build from there.",
          },
          {
            q: "How do we decide what is right for me?",
            a: "We start with your goals and your dental health. The plan is built around what is appropriate for your teeth — not a fixed package.",
          },
        ],
      },
      {
        slug: "teeth-whitening-treatments",
        name: "Teeth Whitening Treatments",
        short: "Professional whitening for a brighter, more even smile.",
        intro:
          "Professional whitening lifts everyday stains and brightens the overall shade of the teeth. The team assesses your starting shade, discusses the options, and gives you clear aftercare so the result stays comfortable.",
        helps: ["Coffee and tea stains", "Everyday dullness", "Uneven tooth tone"],
        benefits: [
          "Supervised by your dental team",
          "Options discussed around your sensitivity",
          "Clear aftercare guidance",
        ],
        steps: [
          {
            title: "Assess your shade",
            body: "We record your starting colour and check the health of your teeth and gums first.",
          },
          {
            title: "Whiten",
            body: "The team explains the whitening option that suits your goals and applies it with care.",
          },
          {
            title: "Protect the result",
            body: "You leave with simple guidance on food, drink and sensitivity for the following days.",
          },
        ],
        faqs: [
          {
            q: "Will whitening lighten crowns or fillings?",
            a: "Whitening affects natural tooth structure. Existing crowns, veneers and fillings keep their original shade, which is why we check your restorations before treatment.",
          },
          {
            q: "What about sensitivity?",
            a: "Some patients notice temporary sensitivity. Tell the team before treatment if you are prone to it so we can pace the whitening accordingly.",
          },
        ],
      },
    ],
  },
  {
    slug: "dental-technology",
    name: "Dental Technology",
    index: "02",
    tagline: "Thoughtful tools for a calmer visit.",
    description:
      "Digital imaging and in-practice technology help the team plan carefully and explain what they see. The aim is a more informed visit, not a more complicated one.",
    tone: "pine",
    icon: "scan",
    treatments: [
      {
        slug: "cerec-same-day-crowns",
        name: "CEREC Same-Day Crowns",
        short: "A crown designed, milled and placed in a single visit.",
        intro:
          "CEREC is a digital workflow that lets the team design and mill a ceramic crown in the practice. Instead of waiting for a laboratory-made restoration, the crown can often be completed on the day of your visit.",
        helps: ["A damaged tooth", "A large failing filling", "A cracked or weakened tooth"],
        benefits: [
          "Design and placement can happen in one visit",
          "Digitally fitted to the prepared tooth",
          "A ceramic restoration made in the practice",
        ],
        steps: [
          {
            title: "Scan",
            body: "The tooth is prepared and a digital scan captures its shape without a traditional impression.",
          },
          {
            title: "Design",
            body: "The team designs the crown on screen, checking the bite and the fit against the neighbouring teeth.",
          },
          {
            title: "Mill and place",
            body: "The ceramic crown is milled in the practice, finished, and bonded into place.",
          },
        ],
        faqs: [
          {
            q: "Is a same-day crown right for every tooth?",
            a: "Not always. The team assesses the tooth and explains whether a CEREC crown or a laboratory-made restoration is the better choice for your situation.",
          },
          {
            q: "What if the crown needs an adjustment?",
            a: "The bite and fit are checked before you leave. If something feels off afterwards, call the practice so the team can review it.",
          },
        ],
      },
      {
        slug: "cone-beam-3d-imaging",
        name: "Cone Beam 3D Imaging",
        short: "A three-dimensional view for careful treatment planning.",
        intro:
          "Cone beam imaging creates a three-dimensional picture of the teeth, jaw and surrounding structures. It gives the team more detail than a flat X-ray when a case calls for it, and the images can be reviewed with you on screen.",
        helps: ["Implant planning", "Complex root anatomy", "Impacted teeth", "Detailed treatment planning"],
        benefits: [
          "A detailed three-dimensional view",
          "Images reviewed together with you",
          "Imaging available in the practice",
        ],
        steps: [
          {
            title: "Position",
            body: "You are seated and positioned so the scanner can capture the area the team needs to see.",
          },
          {
            title: "Scan",
            body: "The scan is quick and painless. You simply stay still while the machine moves around your head.",
          },
          {
            title: "Review",
            body: "The team reviews the images and uses them to explain the findings and plan the next step.",
          },
        ],
        faqs: [
          {
            q: "How is this different from a standard X-ray?",
            a: "A standard X-ray is a flat image. Cone beam imaging shows the area in three dimensions, which helps with planning in more complex cases.",
          },
          {
            q: "Is it used at every appointment?",
            a: "No. The team uses it when the extra detail will genuinely help with diagnosis or treatment planning.",
          },
        ],
      },
      {
        slug: "digital-x-rays",
        name: "Digital X-Rays",
        short: "Clear digital images that appear quickly on screen.",
        intro:
          "Digital X-rays capture images of the teeth, roots and bone and display them almost immediately. The team can enlarge and review them with you, which makes it easier to understand what is happening beneath the surface.",
        helps: ["Detecting decay", "Checking bone levels", "Reviewing roots and existing work"],
        benefits: [
          "Images available quickly",
          "Easy to enlarge and discuss together",
          "Stored with your dental record",
        ],
        steps: [
          {
            title: "Position the sensor",
            body: "A small digital sensor is placed in your mouth for each image.",
          },
          {
            title: "Capture",
            body: "The X-ray is taken and the image appears on screen for the team to review.",
          },
          {
            title: "Discuss",
            body: "We point out what we are seeing and answer your questions before moving on.",
          },
        ],
        faqs: [
          {
            q: "Do I need X-rays at every visit?",
            a: "No. The team recommends imaging when it is needed to answer a question, check a change, or plan treatment.",
          },
          {
            q: "Can I see the images?",
            a: "Yes. The images are on screen, and the team is happy to walk you through them.",
          },
        ],
      },
      {
        slug: "soft-tissue-laser",
        name: "Soft Tissue Laser",
        short: "Precise treatment for selected gum and soft-tissue concerns.",
        intro:
          "A soft tissue laser uses focused light to treat selected areas of the gums and soft tissue. The team may recommend it when precision matters, and will explain why it is being used in your case.",
        helps: ["Gum contouring", "Selected soft-tissue concerns", "Frenum release"],
        benefits: [
          "Targeted treatment",
          "Comfort-focused aftercare",
          "A clear explanation of what to expect",
        ],
        steps: [
          {
            title: "Assess",
            body: "The team examines the area and explains whether laser treatment is appropriate.",
          },
          {
            title: "Treat",
            body: "The laser is used precisely on the selected tissue while you are made comfortable.",
          },
          {
            title: "Heal",
            body: "You receive aftercare guidance and a check-in plan for the following days.",
          },
        ],
        faqs: [
          {
            q: "Is laser treatment uncomfortable?",
            a: "The team uses local anaesthetic where needed and keeps you informed throughout. Tell us if you feel anything unexpected.",
          },
          {
            q: "What is recovery like?",
            a: "Most soft-tissue laser treatment requires simple aftercare. We give you specific instructions based on the area treated.",
          },
        ],
      },
    ],
  },
  {
    slug: "general-family-dentistry",
    name: "General & Family Dentistry",
    index: "03",
    tagline: "A dental home for every age.",
    description:
      "From first check-ups to routine cleanings, general and family dentistry is the steady care that keeps a smile healthy over time. The whole family can be seen in one practice.",
    tone: "sage",
    icon: "heart",
    treatments: [
      {
        slug: "childrens-dentistry",
        name: "Children’s Dentistry",
        short: "A gentle start to a lifetime of dental visits.",
        intro:
          "Children's dentistry focuses on making visits familiar, teaching good habits, and catching small issues early. The team meets children where they are and keeps the pace comfortable.",
        helps: ["First dental visits", "Routine checks", "Prevention", "Growing smiles"],
        benefits: [
          "Age-appropriate explanations",
          "A prevention-first approach",
          "Time to build trust at the child's pace",
        ],
        steps: [
          {
            title: "A friendly introduction",
            body: "The team starts with a conversation and lets your child get comfortable with the room.",
          },
          {
            title: "A look at teeth and gums",
            body: "We check the teeth, gums and bite, explaining what we are doing as we go.",
          },
          {
            title: "Prevention plan",
            body: "You leave with practical guidance on brushing, diet and the next check-up.",
          },
        ],
        faqs: [
          {
            q: "When should my child first visit?",
            a: "There is no single rule that fits every child. Call the practice and the team will help you decide on a sensible starting point.",
          },
          {
            q: "Can I stay with my child?",
            a: "Yes. Tell the team what helps your child feel settled, and we will work with you.",
          },
        ],
      },
      {
        slug: "dental-cleanings-exams",
        name: "Dental Cleanings & Exams",
        short: "Routine care that keeps small problems small.",
        intro:
          "A cleaning and exam is the steady rhythm of good dental health. The hygienist removes plaque and tartar, the dentist checks your teeth and gums, and together you decide what — if anything — needs attention next.",
        helps: ["Plaque and tartar", "Gum health", "Early detection", "A regular baseline"],
        benefits: [
          "A thorough professional clean",
          "An exam with your dentist",
          "A clear, unrushed next step",
        ],
        steps: [
          {
            title: "Clean",
            body: "The hygienist removes plaque and tartar above and around the gumline, then polishes the teeth.",
          },
          {
            title: "Examine",
            body: "The dentist checks the teeth, gums and bite, with imaging if it is needed.",
          },
          {
            title: "Plan",
            body: "We talk through what we found and what, if anything, we recommend before the next visit.",
          },
        ],
        faqs: [
          {
            q: "How often should I come in?",
            a: "Most patients are seen at regular intervals, but the right rhythm depends on your gums, history and home care. The team will recommend an interval for you.",
          },
          {
            q: "What happens during the exam?",
            a: "The dentist checks your teeth, existing restorations, gums and soft tissue, and reviews any imaging with you.",
          },
        ],
      },
      {
        slug: "dental-sealants",
        name: "Dental Sealants",
        short: "A protective coating for the grooves of back teeth.",
        intro:
          "Sealants are thin coatings applied to the chewing surfaces of back teeth, where deep grooves can be hard to keep clean. They create a smoother surface that helps protect the enamel underneath.",
        helps: ["Deep grooves", "Cavity prevention", "Children and adults"],
        benefits: [
          "A quick, non-invasive appointment",
          "Targets hard-to-clean areas",
          "A simple addition to preventive care",
        ],
        steps: [
          {
            title: "Clean the surface",
            body: "The tooth is cleaned and dried so the sealant can bond properly.",
          },
          {
            title: "Apply",
            body: "The sealant is painted into the grooves of the chewing surface.",
          },
          {
            title: "Set",
            body: "A curing light hardens the coating, and we check the bite before you leave.",
          },
        ],
        faqs: [
          {
            q: "Are sealants only for children?",
            a: "No. Sealants can be useful for adults with deep grooves and no existing decay in those areas. The team will assess whether they make sense for you.",
          },
          {
            q: "How long do sealants last?",
            a: "Sealants can last for years with normal wear. We check them at your regular visits and can reapply if needed.",
          },
        ],
      },
      {
        slug: "emergency-dentistry",
        name: "Emergency Dentistry",
        short: "Prompt attention when dental pain or damage can't wait.",
        intro:
          "Dental emergencies can include severe pain, a broken tooth, swelling, or a lost restoration. Call the practice at 701-751-7300 so the team can advise you on the next step and find the earliest appropriate opening.",
        helps: ["Severe toothache", "Broken or knocked tooth", "Swelling", "Lost filling or crown"],
        benefits: [
          "A phone call is the fastest first step",
          "Same-day guidance when an opening allows",
          "Care focused on the immediate problem first",
        ],
        steps: [
          {
            title: "Call the practice",
            body: "Tell the team what happened, where it hurts, and whether there is swelling or bleeding.",
          },
          {
            title: "Assessment",
            body: "We examine the area and use imaging if needed to understand the cause.",
          },
          {
            title: "Stabilise and plan",
            body: "The immediate problem is treated or eased, and we set out the follow-up care.",
          },
        ],
        faqs: [
          {
            q: "What counts as a dental emergency?",
            a: "Severe or worsening pain, a broken tooth, significant swelling, bleeding that will not stop, or a lost restoration are all reasons to call. If you have facial swelling that affects breathing or swallowing, seek urgent medical care.",
          },
          {
            q: "What should I do while I wait?",
            a: "Keep the area clean, avoid very hot or cold food and drink, and follow any instructions the team gives you on the phone.",
          },
        ],
      },
      {
        slug: "fluoride-treatments",
        name: "Fluoride Treatments",
        short: "A concentrated fluoride application to support enamel.",
        intro:
          "Fluoride treatments apply a concentrated dose of fluoride to the teeth to support enamel and help reduce the risk of decay. They are quick, painless, and often part of a preventive visit.",
        helps: ["Cavity risk", "Sensitive enamel", "Prevention for children and adults"],
        benefits: ["A quick in-practice treatment", "Supports everyday prevention", "Suitable for a range of ages"],
        steps: [
          {
            title: "Assess",
            body: "The team checks your teeth and gums and confirms whether a fluoride treatment is appropriate.",
          },
          {
            title: "Apply",
            body: "The fluoride is applied to the teeth as a varnish or gel, depending on what is suitable.",
          },
          {
            title: "Aftercare",
            body: "You receive simple guidance on eating and drinking in the hours afterwards.",
          },
        ],
        faqs: [
          {
            q: "Is a fluoride treatment necessary?",
            a: "It depends on your decay risk and home care. The team will recommend it only when it adds value to your preventive plan.",
          },
          {
            q: "Can children have fluoride treatment?",
            a: "Yes, when appropriate. The team selects the form and amount based on the patient's age and needs.",
          },
        ],
      },
      {
        slug: "night-guards",
        name: "Night Guards",
        short: "A custom guard to protect teeth from night-time grinding.",
        intro:
          "A night guard is a custom-made cover worn over the teeth while you sleep. It creates a cushion between the upper and lower teeth, helping protect enamel, restorations and the jaw from the effects of clenching and grinding.",
        helps: ["Teeth grinding", "Jaw clenching", "Worn enamel", "Morning jaw soreness"],
        benefits: ["Custom fit", "Protects teeth and existing work", "Designed for comfort during sleep"],
        steps: [
          {
            title: "Assess the wear",
            body: "The team looks for signs of grinding and checks how your bite meets.",
          },
          {
            title: "Take an impression",
            body: "We record the shape of your teeth so the guard can be made to fit precisely.",
          },
          {
            title: "Fit and review",
            body: "The guard is checked for comfort and balance, with adjustments if needed.",
          },
        ],
        faqs: [
          {
            q: "How do I know if I grind my teeth?",
            a: "Common signs include worn edges, jaw soreness in the morning, headaches, and a partner noticing the sound. The team can check for wear during your exam.",
          },
          {
            q: "Can I use an over-the-counter guard?",
            a: "Store-bought guards are not shaped to your bite. A custom guard is made from a record of your teeth and checked for fit by the team.",
          },
        ],
      },
      {
        slug: "oral-cancer-screenings",
        name: "Oral Cancer Screenings",
        short: "A routine soft-tissue check during your dental exam.",
        intro:
          "An oral cancer screening is a visual and physical check of the soft tissues in and around the mouth. It is a routine part of a dental exam, and any area that needs a closer look is discussed with you.",
        helps: ["Soft-tissue changes", "Routine screening", "Peace of mind"],
        benefits: ["Included in a thorough exam", "A chance to ask about changes you have noticed", "Clear next steps if something needs review"],
        steps: [
          {
            title: "Review",
            body: "The team asks about your health history and any changes you have noticed.",
          },
          {
            title: "Examine",
            body: "The lips, tongue, gums, cheeks and throat are checked visually and by touch.",
          },
          {
            title: "Discuss",
            body: "Anything that needs monitoring or further review is explained clearly.",
          },
        ],
        faqs: [
          {
            q: "How often is screening done?",
            a: "Soft-tissue checks are part of a routine dental exam. Tell the team about any new or changing area between visits.",
          },
          {
            q: "Does screening diagnose cancer?",
            a: "No. A screening identifies areas that may need a closer look. If needed, the team will refer you for further assessment.",
          },
        ],
      },
      {
        slug: "scaling-root-planing",
        name: "Scaling & Root Planing",
        short: "A deeper clean for gums and tooth roots.",
        intro:
          "Scaling and root planing is a deeper cleaning for patients with gum inflammation or pocketing. The treatment removes plaque and tartar from below the gumline and smooths the root surfaces so the gums can settle.",
        helps: ["Gum inflammation", "Bleeding gums", "Periodontal pockets", "Tartar below the gumline"],
        benefits: ["Targets the cause of gum irritation", "A measured, step-by-step approach", "Follow-up to check healing"],
        steps: [
          {
            title: "Measure",
            body: "The team records pocket depths and gum health so the treatment is based on your needs.",
          },
          {
            title: "Clean",
            body: "Plaque and tartar are removed from below the gumline, and the roots are smoothed.",
          },
          {
            title: "Review",
            body: "A follow-up visit checks how the gums have responded and what maintenance is needed.",
          },
        ],
        faqs: [
          {
            q: "Is it the same as a regular cleaning?",
            a: "No. A routine cleaning focuses above and just around the gumline. Scaling and root planing goes deeper and is planned around gum disease.",
          },
          {
            q: "Will it be uncomfortable?",
            a: "The team uses anaesthetic where needed and explains each step. Let us know if you are feeling sensitive.",
          },
        ],
      },
      {
        slug: "sports-mouth-guards",
        name: "Sports Mouth Guards",
        short: "Custom protection for practices and game days.",
        intro:
          "A sports mouth guard cushions the teeth and jaw during contact or high-impact activity. A custom guard is made from a record of your mouth, so it stays in place and protects more comfortably than a loose stock guard.",
        helps: ["Contact sports", "Training and games", "Protecting braces or restorations"],
        benefits: ["Custom fit", "Comfortable enough to wear", "Protects teeth and soft tissue"],
        steps: [
          {
            title: "Record your bite",
            body: "We take an impression or scan of your teeth to build the guard's shape.",
          },
          {
            title: "Make the guard",
            body: "The guard is made to cover your teeth and cushion the bite.",
          },
          {
            title: "Check the fit",
            body: "We check comfort, coverage and breathing before you take it onto the field.",
          },
        ],
        faqs: [
          {
            q: "Can I wear a sports guard with braces?",
            a: "Yes, a guard can be made to accommodate braces. Tell the team so the fit is planned correctly.",
          },
          {
            q: "How do I care for it?",
            a: "Rinse it after use, store it in a ventilated case, and bring it to your dental visits so we can check the fit.",
          },
        ],
      },
      {
        slug: "tmj-treatments",
        name: "TMJ Treatments",
        short: "Care for jaw joint discomfort and clenching-related symptoms.",
        intro:
          "TMJ treatment addresses discomfort around the jaw joint and the muscles that move it. The team assesses your bite, jaw movement and clenching habits, then discusses options that may help reduce strain.",
        helps: ["Jaw soreness", "Clicking or popping", "Clenching", "Headaches linked to jaw strain"],
        benefits: ["A careful assessment before treatment", "Options matched to the cause", "Coordination with general dental care"],
        steps: [
          {
            title: "Assess",
            body: "We check jaw movement, bite, tenderness and signs of clenching or grinding.",
          },
          {
            title: "Discuss options",
            body: "The team explains which conservative measures or appliances may be appropriate.",
          },
          {
            title: "Review",
            body: "We check how things are settling and adjust the plan if needed.",
          },
        ],
        faqs: [
          {
            q: "What causes TMJ discomfort?",
            a: "Causes vary and can include clenching, bite strain, injury or joint changes. The assessment looks at your specific pattern.",
          },
          {
            q: "Is a night guard the same as TMJ treatment?",
            a: "A night guard can protect the teeth from grinding, but TMJ care is broader. The team will explain what is relevant to your symptoms.",
          },
        ],
      },
      {
        slug: "tooth-extractions",
        name: "Tooth Extractions",
        short: "Removing a tooth when it cannot be saved or is causing harm.",
        intro:
          "An extraction removes a tooth that is too damaged to restore or is causing a problem for the rest of the mouth. The team explains why removal is being recommended and what replacement options may follow.",
        helps: ["A tooth that cannot be restored", "Advanced decay or fracture", "Crowding", "Infection"],
        benefits: ["A clear explanation of why removal is needed", "Comfort-focused appointment", "A plan for what comes next"],
        steps: [
          {
            title: "Assess",
            body: "We examine the tooth and imaging to confirm the diagnosis and plan the removal.",
          },
          {
            title: "Remove",
            body: "The tooth is removed with local anaesthetic, and the area is cared for as we go.",
          },
          {
            title: "Aftercare",
            body: "You receive written aftercare guidance and a follow-up plan if needed.",
          },
        ],
        faqs: [
          {
            q: "Will I need a replacement tooth?",
            a: "It depends on which tooth is removed and how it affects your bite. The team will discuss options such as a bridge, implant or denture where relevant.",
          },
          {
            q: "How long is recovery?",
            a: "Most patients settle over the following days. Follow the aftercare guidance and call the practice if something does not feel right.",
          },
        ],
      },
      {
        slug: "wisdom-teeth",
        name: "Wisdom Teeth",
        short: "Assessment and removal of third molars when they cause problems.",
        intro:
          "Wisdom teeth are the third molars at the back of the mouth. Some emerge without issue; others become impacted, crowd the area or are difficult to keep clean. The team assesses yours and discusses whether removal makes sense.",
        helps: ["Impacted wisdom teeth", "Pain at the back of the mouth", "Crowding", "Hard-to-clean areas"],
        benefits: ["Imaging-based assessment", "A clear explanation of the position", "A plan for removal when needed"],
        steps: [
          {
            title: "Image and assess",
            body: "X-rays or 3D imaging show the position of the wisdom teeth and nearby structures.",
          },
          {
            title: "Discuss",
            body: "We explain the risks of leaving them versus removing them in your case.",
          },
          {
            title: "Remove or monitor",
            body: "If removal is recommended, we plan the appointment and aftercare. Otherwise, we keep an eye on them.",
          },
        ],
        faqs: [
          {
            q: "Do all wisdom teeth need to come out?",
            a: "No. Wisdom teeth that are healthy, fully erupted and easy to clean may not need removal. The team assesses each case.",
          },
          {
            q: "What is recovery like after removal?",
            a: "Recovery varies with the position of the tooth. The team gives specific aftercare guidance and checks on your progress.",
          },
        ],
      },
    ],
  },
  {
    slug: "restorative-dentistry",
    name: "Restorative Dentistry",
    index: "04",
    tagline: "Bring back comfort, function and confidence.",
    description:
      "When a tooth is damaged or missing, restorative care rebuilds what you need to eat, speak and smile comfortably. The focus is on a stable, natural-feeling result.",
    tone: "gold",
    icon: "shield",
    treatments: [
      {
        slug: "dental-bridges",
        name: "Dental Bridges",
        short: "A fixed replacement for one or more missing teeth.",
        intro:
          "A dental bridge replaces a missing tooth or teeth by anchoring a false tooth to the neighbouring teeth or implants. It restores the outline of the smile and helps distribute the bite more evenly.",
        helps: ["One or more missing teeth", "A gap in the smile", "Bite changes after tooth loss"],
        benefits: ["Fixed in place", "Restores the appearance of the smile", "Helps support the surrounding bite"],
        steps: [
          {
            title: "Plan",
            body: "We examine the gap, the supporting teeth and your bite to choose a suitable design.",
          },
          {
            title: "Prepare and record",
            body: "The supporting teeth are prepared and a digital or physical record is taken.",
          },
          {
            title: "Fit the bridge",
            body: "The finished bridge is checked for fit, comfort and appearance before it is secured.",
          },
        ],
        faqs: [
          {
            q: "Is a bridge better than an implant?",
            a: "Both replace missing teeth in different ways. The right choice depends on the health of the neighbouring teeth, the bone and your preferences. We explain the trade-offs.",
          },
          {
            q: "How do I clean under a bridge?",
            a: "The team shows you how to clean around and beneath the bridge with the appropriate tools.",
          },
        ],
      },
      {
        slug: "dental-crowns",
        name: "Dental Crowns",
        short: "A custom cover that restores a damaged or weakened tooth.",
        intro:
          "A crown covers the visible part of a tooth to restore its shape, strength and appearance. It is used when a tooth is significantly damaged, has had root canal treatment, or needs more protection than a filling can provide.",
        helps: ["A cracked or broken tooth", "A large failing filling", "A tooth after root canal treatment", "Worn back teeth"],
        benefits: ["Protects the remaining tooth", "Restores the bite surface", "Shaped to match the surrounding teeth"],
        steps: [
          {
            title: "Assess and prepare",
            body: "We check the tooth and reshape it so the crown can fit over it.",
          },
          {
            title: "Record the shape",
            body: "A scan or impression records the prepared tooth and the bite.",
          },
          {
            title: "Fit the crown",
            body: "The crown is checked for fit and colour, then secured into place.",
          },
        ],
        faqs: [
          {
            q: "Will a crown look like my other teeth?",
            a: "The crown is shaped and shaded to fit with your smile. We check the appearance before it is finalised.",
          },
          {
            q: "How long do crowns last?",
            a: "With good care and regular visits, a crown can serve for many years. We check the margins and bite at your check-ups.",
          },
        ],
      },
      {
        slug: "dental-fillings",
        name: "Dental Fillings",
        short: "Tooth-coloured repair for decay and small damage.",
        intro:
          "A filling removes decayed tooth structure and rebuilds the area with a tooth-coloured material. The result restores the surface of the tooth and helps stop the decay from progressing.",
        helps: ["Tooth decay", "Small chips", "Worn fillings", "Minor fractures"],
        benefits: ["Tooth-coloured material", "Conservative repair", "Restores the chewing surface"],
        steps: [
          {
            title: "Numb and clean",
            body: "The area is numbed and the decayed portion is removed.",
          },
          {
            title: "Fill",
            body: "The filling material is placed in layers and shaped to match the tooth.",
          },
          {
            title: "Check the bite",
            body: "The filling is hardened, polished and checked so your bite feels even.",
          },
        ],
        faqs: [
          {
            q: "Do tooth-coloured fillings last as long as metal ones?",
            a: "Longevity depends on the size and location of the filling and your habits. The team will recommend the material that suits the tooth.",
          },
          {
            q: "Will the filling be visible?",
            a: "The material is shade-matched to the tooth, so it is intended to blend in. We check the appearance before you leave.",
          },
        ],
      },
      {
        slug: "dental-implants",
        name: "Dental Implants",
        short: "A long-term replacement for a missing tooth root.",
        intro:
          "A dental implant is a small post placed in the jaw to support a crown, bridge or denture. It replaces the missing tooth root and gives the restoration a stable foundation.",
        helps: ["A missing tooth", "Several missing teeth", "Support for a denture", "A stable bite"],
        benefits: ["A fixed, stable foundation", "Does not rely on neighbouring teeth", "Planned with detailed imaging"],
        steps: [
          {
            title: "Plan",
            body: "We assess the bone, gums and bite, often with 3D imaging, to plan the implant position.",
          },
          {
            title: "Place the implant",
            body: "The implant is placed into the jaw with local anaesthetic, and the site is left to heal.",
          },
          {
            title: "Restore",
            body: "Once healed, the implant is fitted with the planned crown, bridge or denture.",
          },
        ],
        faqs: [
          {
            q: "How long does implant treatment take?",
            a: "Timing depends on healing and whether other procedures are needed. The team sets out a timeline after the assessment.",
          },
          {
            q: "Am I a candidate for an implant?",
            a: "Bone volume, gum health and general health all matter. The team assesses these factors and discusses alternatives if an implant is not suitable.",
          },
        ],
      },
      {
        slug: "dental-inlays-onlays",
        name: "Dental Inlays & Onlays",
        short: "Custom restorations for larger areas of damage.",
        intro:
          "Inlays and onlays are custom-made restorations that fit into or over a damaged tooth. They are a middle ground between a filling and a crown, used when more of the tooth needs rebuilding but a full crown is not necessary.",
        helps: ["Large areas of decay", "A cracked cusp", "A failing large filling", "Teeth that need more than a filling"],
        benefits: ["Preserves more tooth than a crown", "Custom-shaped to the tooth", "Restores the bite surface"],
        steps: [
          {
            title: "Prepare",
            body: "The damaged area is cleaned and shaped to receive the restoration.",
          },
          {
            title: "Record",
            body: "A scan or impression captures the shape for the custom restoration.",
          },
          {
            title: "Bond",
            body: "The inlay or onlay is checked for fit, then bonded into place and polished.",
          },
        ],
        faqs: [
          {
            q: "How is an onlay different from a crown?",
            a: "An onlay covers part of the tooth, while a crown covers the whole visible surface. An onlay preserves more natural tooth when the damage allows it.",
          },
          {
            q: "Does it take more than one visit?",
            a: "It can. The restoration is custom-made, so the team will explain the number of visits and the temporary protection in between.",
          },
        ],
      },
      {
        slug: "dentures",
        name: "Dentures",
        short: "Removable replacement for missing teeth, partial or complete.",
        intro:
          "Dentures replace missing teeth and the surrounding tissue with a removable appliance. A partial denture fills a gap, while a complete denture replaces a full arch. The team plans the fit around your remaining teeth and bite.",
        helps: ["Several missing teeth", "A full arch of missing teeth", "Support for facial contours", "Chewing and speaking comfort"],
        benefits: ["Removable and cleanable", "Restores the outline of the smile", "Planned around your remaining teeth"],
        steps: [
          {
            title: "Assess",
            body: "We review your remaining teeth, gums and bite to choose the denture design.",
          },
          {
            title: "Record and fit",
            body: "Impressions and measurements are used to make the denture, with fittings along the way.",
          },
          {
            title: "Review",
            body: "We check comfort and function, adjusting the fit as your mouth settles.",
          },
        ],
        faqs: [
          {
            q: "How long does it take to adjust to dentures?",
            a: "It varies. Speaking and eating can feel different at first, and the team supports you through the adjustment with checks and adjustments.",
          },
          {
            q: "Can I sleep in my dentures?",
            a: "The team will give you specific guidance based on your denture and gum health. Cleaning and rest periods are part of good denture care.",
          },
        ],
      },
      {
        slug: "root-canal-treatments",
        name: "Root Canal Treatments",
        short: "Treating infection inside a tooth to keep it in place.",
        intro:
          "Root canal treatment removes infected or inflamed tissue from inside a tooth, then seals the space to help protect it from further infection. The goal is to relieve discomfort and keep the natural tooth where possible.",
        helps: ["Persistent tooth pain", "Infection inside the tooth", "A tooth that needs saving", "Pain when biting"],
        benefits: ["Aims to keep the natural tooth", "Relieves pressure from infection", "Often followed by a crown for protection"],
        steps: [
          {
            title: "Diagnose",
            body: "We examine the tooth and use imaging to confirm that the pulp is the source of the problem.",
          },
          {
            title: "Clean and seal",
            body: "The inside of the tooth is cleaned, shaped and sealed with local anaesthetic.",
          },
          {
            title: "Restore",
            body: "The tooth is restored, often with a crown, so it can handle normal biting forces again.",
          },
        ],
        faqs: [
          {
            q: "Is a root canal painful?",
            a: "The treatment is carried out with local anaesthetic. Most patients are relieved to have the source of the pain treated, and the team keeps you informed throughout.",
          },
          {
            q: "Do I always need a crown afterwards?",
            a: "Not always, but back teeth often need a crown to protect them after root canal treatment. The team will explain what is appropriate for your tooth.",
          },
        ],
      },
    ],
  },
]);

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getTreatment(categorySlug: string, treatmentSlug: string) {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  const treatment = category.treatments.find((item) => item.slug === treatmentSlug);
  if (!treatment) return undefined;
  return { category, treatment };
}

function generalTreatmentAnswer(category: Category) {
  switch (category.slug) {
    case "cosmetic-dentistry":
      return "The team will assess your teeth, gums and the change you have in mind before recommending this treatment. If it is not appropriate, they will explain the alternatives.";
    case "dental-technology":
      return "The team uses this technology when it will add useful detail to your care. The examination and your goals determine whether it is part of your plan.";
    case "restorative-dentistry":
      return "The team will examine the tooth, your bite and the surrounding teeth, then explain whether this treatment is appropriate or whether another option would serve you better.";
    default:
      return "The team will examine your teeth and gums, talk through your concerns, and explain whether this treatment is the right next step. You can ask questions before deciding.";
  }
}

export function getTreatmentFaqs(category: Category, treatment: Treatment) {
  if (treatment.faqs.length >= 3) return treatment.faqs;
  return [
    ...treatment.faqs,
    {
      q: "Is this treatment right for me?",
      a: generalTreatmentAnswer(category),
    },
  ];
}

export function allTreatments() {
  return categories.flatMap((category) =>
    category.treatments.map((treatment) => ({ category, treatment })),
  );
}

export const totalTreatments = categories.reduce(
  (total, category) => total + category.treatments.length,
  0,
);
