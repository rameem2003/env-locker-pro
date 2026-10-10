export const pricePlans = [
  {
    planName: "Free",
    planType: "FREE",
    title: "Individual",
    price: 0,
    currency: "BDT",
    subscriptionPeriod: "Per Month",
    description: "Perfect for individuals and small teams",
    freeTeam: 2,
    freeProject: 2,
    unlimitedTeam: false,
    unlimitedProject: false,
    memberLimit: 1,
    popular: false,
    fetures: [
      "Create up to 2 teams",
      "Create up to 2 projects",
      "1 member per team",
      "Unlimited Edits and Revisions",
    ],
  },
  {
    planName: "Pro",
    planType: "PRO",
    title: "Team",
    price: 10,
    currency: "BDT",
    subscriptionPeriod: "Per Month",
    description: "Ideal for growing teams and businesses",
    freeTeam: 0,
    freeProject: 0,
    unlimitedTeam: true,
    unlimitedProject: true,
    memberLimit: 0,
    popular: true,
    fetures: [
      "Create unlimited teams",
      "Create unlimited projects",
      "Unlimited members per team",
      "Access to all premium features",
      "Unlimited Edits and Revisions",
    ],
  },
];

// get the type of plan by planType
export type PricePlanType = (typeof pricePlans)[0];
