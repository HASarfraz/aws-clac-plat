import config from './cdk-config.json';

interface AwsAcc {
  account: string,
  region: string
}

export const getAwsAcc = () : AwsAcc => {
  const {account, region} = config.aws;

  if (!account || !region) {
    throw new Error('AWS account or region is missing.')
  }

  return { account, region };
};