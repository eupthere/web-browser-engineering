import net from 'net';

class URL {
  constructor(url) {
    this.scheme = url.split('://')[0];
    if (this.scheme !== 'http') {
      throw new Error('Only http scheme is supported');
    }
    this.host = url.split('://')[1].split('/')[0];
    this.path = '/' + (url.split('://')[1].split('/')[1] ?? '');
  }

  async request() {
    return new Promise((resolve, reject) => {
      const socket = new net.Socket();
      const responseHeaders = new Map();
      let responseData = '';

      socket.on('data', (data) => {
        responseData += data.toString('utf-8');
      });

      socket.on('end', () => {
        const response = responseData.split('\r\n');

        const [version, status, explanation] = response[0].split(' ').filter(v => v !== '');

        for (const line of response.slice(1)) {
          if (line === '') break;
          const [header, value] = line.split(':').map(v => v.trim());
          responseHeaders.set(header.toLocaleLowerCase(), value);
          if (responseHeaders.has('transfer-encoding') || responseHeaders.has('content-encoding')) {
            throw new Error('Unsupported headers detected');
          }
        }

        const content = response.slice(response.indexOf('') + 1).join('\r\n');
        socket.destroy();
        resolve(content);

        console.log(`Version: ${version}, Status: ${status}, Explanation: ${explanation}`);
      });

      socket.on('error', (err) => {
        socket.destroy();
        reject(err);
      });

      socket.connect(80, this.host);
      const request = `GET ${this.path} HTTP/1.0` +
        `\r\nHost: ${this.host}` +
        `\r\n\r\n`;
      socket.write(request, 'utf-8');
    })
  }
}

const u = new URL('http://example.org');
const response = u.request();
console.log('Content: ' + await response);