import React from "react";

  const ReivewProduct =async ({
  params,
}: {
  params: Promise<{ id: string; reviewId: string }>;
}) => {
  const { id, reviewId } = await params;
  console.log("====================================");
  console.log({ id, reviewId });
  console.log("====================================");
  return <div>  review {reviewId} of   Product {id}  </div>;
};

export default ReivewProduct;
