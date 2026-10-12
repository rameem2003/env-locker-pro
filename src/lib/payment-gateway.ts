import SSLCommerzPayment from "sslcommerz-lts";
// const SSLCommerzPayment = require("sslcommerz-lts");
const store_id = process.env.SSLCOMMERZ_STORE_ID!;
const store_passwd = process.env.SSLCOMMERZ_STORE_PASSWORD!;
const is_live = false;

export const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);

export const initiatePayment = async (
  price: number = 0,
  currency: string = "BDT",
  userId: string,
  userName: string,
  email: string,
) => {
  const tran_id = `TXN-${Date.now()}`; // Generate a unique transaction ID

  const baseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;

  const data = {
    total_amount: price,
    currency: currency,
    tran_id: tran_id,
    // SSLCommerz redirects to these POST endpoints after payment interaction
    success_url: `${baseUrl}/api/payment/success?tran_id=${tran_id}&userId=${userId}`,
    fail_url: `${baseUrl}/api/payment/fail?tran_id=${tran_id}`,
    cancel_url: `${baseUrl}/api/payment/cancel?tran_id=${tran_id}`,
    ipn_url: `${baseUrl}/api/payment/ipn`,
    shipping_method: "No",
    product_name: "Digital Service",
    product_category: "General",
    product_profile: "general",
    cus_name: userName,
    cus_email: email,
    cus_add1: "Dhaka",
    cus_add2: "Dhaka",
    cus_city: "Dhaka",
    cus_state: "Dhaka",
    cus_postcode: "1000",
    cus_country: "Bangladesh",
    cus_phone: "01700000000",
    ship_name: "Customer Name",
    ship_add1: "Dhaka",
    ship_add2: "Dhaka",
    ship_city: "Dhaka",
    ship_state: "Dhaka",
    ship_postcode: "1000",
    ship_country: "Bangladesh",
  };

  const apiResponse = await sslcz.init(data);

  if (apiResponse?.GatewayPageURL) {
    return {
      success: true,
      url: apiResponse.GatewayPageURL,
    };
  } else {
    return {
      success: false,
      message: "Failed to initiate payment",
    };
  }
};
