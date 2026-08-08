import '@testing-library/jest-dom';
import 'jest-mock-extended';

// Polyfill Request for API tests in jsdom environment
if (typeof global.Request === 'undefined') {
  global.Request = class Request {
    url: string;
    method: string;
    body: any;
    constructor(url: string, init: any = {}) {
      this.url = url;
      this.method = init.method || 'GET';
      this.body = init.body;
    }
    async json() {
      return JSON.parse(this.body);
    }
  } as any;
}

// Polyfill Response for API tests
if (typeof global.Response === 'undefined' || !global.Response.json) {
  const OriginalResponse = global.Response;
  
  class PolyfilledResponse {
    body: any;
    status: number;
    constructor(body: any, init: any = {}) {
      this.body = body;
      this.status = init.status || 200;
    }
    async json() {
      return typeof this.body === 'string' ? JSON.parse(this.body) : this.body;
    }
    static json(data: any, init: any = {}) {
      return new PolyfilledResponse(JSON.stringify(data), init);
    }
  }
  
  global.Response = (OriginalResponse ? Object.assign(OriginalResponse, { json: PolyfilledResponse.json }) : PolyfilledResponse) as any;
}


