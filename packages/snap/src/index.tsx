import { type OnHomePageHandler, type OnRpcRequestHandler, type SetStateParams } from '@metamask/snaps-sdk';
import { Box, Heading, Copyable } from '@metamask/snaps-sdk/jsx';

/**
 * Handle incoming JSON-RPC requests, sent through `wallet_invokeSnap`.
 *
 * @param args - The request handler args as object.
 * @param args.origin - The origin of the request, e.g., the website that
 * invoked the snap.
 * @param args.request - A validated JSON-RPC request object.
 * @returns The result of `snap_dialog`.
 * @throws If the request method is not valid for this snap.
 */
export const onRpcRequest: OnRpcRequestHandler = async ({
  origin,
  request,
}) => {
  switch (request.method) {

    case 'setIdentity':
      const params = request.params as SetStateParams;
      return await snap.request({
        method: "snap_manageState",
        params: {
          operation: "update",
          newState: params,
          encrypted: false,
        },
      });

    case 'getIdentity':
      return await snap.request({
        method: "snap_manageState",
        params: {
          operation: "get",
          encrypted: false,
        },
      });

    case 'clearIdentity':
      return await snap.request({
        method: "snap_manageState",
        params: {
          operation: "clear",
          encrypted: false,
        },
      });

    default:
      throw new Error('Method not found.');
  }
};

export const onHomePage: OnHomePageHandler = async () => {
  const identity = await snap.request({
    method: "snap_manageState",
    params: {
      operation: "get",
      encrypted: false,
    },
  });

  return {
    content: (
      <Box>
        <Heading>Open Republic Identity</Heading>
        <Copyable value={identity ? identity.did as string : ""}></Copyable>
      </Box>
    ),
  };
};
