const STALLED = 30_000;

/** Posts a form, tells how much has been sent, and gives up only when nothing has happened for a while. */
export function sendForm(url: string, body: FormData, onProgress: (percent: number) => void) {
  return new Promise<{ status: number; answer: { id?: string; confirmationSent?: boolean } | null }>((resolve, reject) => {
    // fetch() cannot tell how much of a request has been sent.
    const request = new XMLHttpRequest();
    let timer: ReturnType<typeof setTimeout>;
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(() => request.abort(), STALLED);
    };
    request.upload.onprogress = ({ loaded, total }) => {
      wait();
      onProgress(Math.floor((loaded / total) * 100));
    };
    request.onload = () => resolve({ status: request.status, answer: request.response });
    request.onerror = request.onabort = () => reject(new Error("Not sent"));
    request.onloadend = () => clearTimeout(timer);
    request.open("POST", url);
    request.responseType = "json";
    request.send(body);
    wait();
  });
}
