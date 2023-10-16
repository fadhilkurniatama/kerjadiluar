import { FC, Fragment, ReactElement } from 'react';

export const EditArticleModule: FC = (): ReactElement => {
  return (
    <Fragment>
      <div className="flex justify-center place-items-center py-5">
        <div className="bg-white w-full h-full shadow-lg px-3 py-3">
          <div className="px-2 py-2">
            <form>
              <h1>Test form edit article</h1>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
