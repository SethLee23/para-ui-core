import React from 'react';
import { render, screen } from '@testing-library/react';
import ContentBox from '../../../src/ContentBox';
import Loading from '../../../src/Loading';
import Empty from '../../../src/Empty';

describe('ContentBox Component', () => {
    it('renders children correctly', () => {
        render(
            <ContentBox>
                <div>测试内容</div>
            </ContentBox>
        );
        expect(screen.getByText(/测试内容/)).toBeInTheDocument();
    });

    it('shows loading component when loading is true', () => {
        const { container } = render(
            <ContentBox
                loading={true}
                loadingComponent={<Loading className="custom-loading" />}
            >
                <div>测试内容</div>
            </ContentBox>
        );
        expect(container.querySelector('.custom-loading')).toBeInTheDocument();
    });

    it('shows empty component when empty is true and loading is false', () => {
        const { container } = render(
            <ContentBox
                loading={false}
                empty={true}
                emptyComponent={<Empty className="custom-empty" />}
            >
                <div>测试内容</div>
            </ContentBox>
        );
        expect(container.querySelector('.custom-empty')).toBeInTheDocument();
    });

    it('does not show loading or empty components when neither is true', () => {
        render(
            <ContentBox
                loading={false}
                empty={false}
            >
                <div>正常内容</div>
            </ContentBox>
        );
        expect(screen.getByText(/正常内容/)).toBeInTheDocument();
    });

    it('applies custom styles and class names', () => {
        const { container } = render(
            <ContentBox
                className="custom-class"
                style={{ border: '1px solid red' }}
            >
                <div>测试内容</div>
            </ContentBox>
        );
        expect(container.firstChild).toHaveClass('custom-class');
        expect(container.firstChild).toHaveStyle('border: 1px solid red');
    });
});
