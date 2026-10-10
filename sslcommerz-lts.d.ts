declare module "sslcommerz-lts" {
  interface SSLCommerzResponse {
    GatewayPageURL?: string;
    [key: string]: unknown;
  }

  class SSLCommerzPayment {
    constructor(storeId: string, storePassword: string, live: boolean);

    init(data: Record<string, unknown>): Promise<SSLCommerzResponse>;
  }

  export default SSLCommerzPayment;
}
