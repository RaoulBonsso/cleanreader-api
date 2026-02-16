import axios from 'axios';

export interface FetchOptions {
  timeout?: number;
  userAgent?: string;
  maxRedirects?: number;
}

export interface FetchResult {
  html: string;
  url: string;
  statusCode: number;
}

const DEFAULT_USER_AGENT = 'Mozilla/5.0 (compatible; CleanReaderBot/1.0; +https://cleanreader.dev)';

export async function fetchUrl(
  url: string,
  options: FetchOptions = {}
): Promise<FetchResult> {
  const {
    timeout = 10000,
    userAgent = DEFAULT_USER_AGENT,
    maxRedirects = 5,
  } = options;

  try {
    const response = await axios.get(url, {
      timeout,
      maxRedirects,
      headers: {
        'User-Agent': userAgent,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate',
      },
      validateStatus: (status) => status < 500, // Accept 4xx
    });

    if (response.status >= 400) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return {
      html: response.data,
      url: response.request.res.responseUrl || url, // Final URL after redirects
      statusCode: response.status,
    };
  } catch (error: any) {
    if (error.code === 'ECONNABORTED') {
      throw new Error(`Timeout: URL took longer than ${timeout}ms to respond`);
    }
    if (error.code === 'ENOTFOUND') {
      throw new Error(`DNS lookup failed: ${url}`);
    }
    throw new Error(`Failed to fetch URL: ${error.message}`);
  }
}
