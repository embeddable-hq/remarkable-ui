export const sankeyDataMock = {
  datasets: [
    {
      data: [
        { from: 'Organic', to: 'Sign up', flow: 40 },
        { from: 'Paid', to: 'Sign up', flow: 25 },
        { from: 'Referral', to: 'Sign up', flow: 15 },
        { from: 'Organic', to: 'Bounce', flow: 30 },
        { from: 'Paid', to: 'Bounce', flow: 20 },
        { from: 'Sign up', to: 'Trial', flow: 50 },
        { from: 'Sign up', to: 'Churn', flow: 30 },
        { from: 'Trial', to: 'Paid plan', flow: 20 },
      ],
    },
  ],
};
