function BestSellers() {
  const items = [
    {
      id: 1,
      title: "Celebrate mom with an Amazon gift card",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/Abigail/Cat_Card_Gift_Card_0.5x._SY304_CB780912285_.jpg",
    },
    {
      id: 2,
      title: "15% off Everyday Essentials",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/NY_nta_promo_ad_topper._CB774113522_.jpg",
    },
    {
      id: 3,
      title: "Shop Mzansi",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/53/RBSxFELA/2025/6cards/vouchers/Voucher_party_CC_DT0.5x._SY304_CB780646244_.jpg",
    },
    {
      id: 4,
      title: "Mother's Day gifting",
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/53/Amazon.za/Events/2026/Mothers_day/Mothers_days_186x116_Books._SY116_CB780402600_.jpg",
    },
  ];

  return (
    <div className="best-sellers">
      <h2>Amazon Best Sellers</h2>

      <div className="best-grid">
        {items.map((item) => (
          <div key={item.id} className="best-card">
            <img src={item.image} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BestSellers;
