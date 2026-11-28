export const SkeletonRows = () => (
  <>
    {Array.from({ length: 5 }, (_, index) => (
      <tr key={index} className="skeleton-row">
        <td>
          <span className="skeleton skeleton-key" />
        </td>
        <td>
          <span className="skeleton skeleton-task" />
        </td>
        <td>
          <span className="skeleton skeleton-status" />
        </td>
        <td>
          <span className="skeleton skeleton-date" />
        </td>
      </tr>
    ))}
  </>
);
