import type { Response } from 'express';

const generalResponse = (res: Response, result: unknown, Status: any): void => {
  const response = {
    data: result,
    status: Status,
  };
  res.json(response);
};

export { generalResponse };
